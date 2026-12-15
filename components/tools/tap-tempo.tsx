"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Copy, Download, Mic, MicOff, Play, RotateCcw, Square, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { ToolFrame } from "@/components/tools/_frame";
import { downloadBytes } from "@/components/offline/download";
import {
    addTap,
    computeTapTempo,
    demoTaps,
    formatTapTempoReport,
    parseTapTimestamps,
    removeLastTap,
    tempoLabel,
} from "@/lib/tap-tempo";

const AUDIO_VIDEO_EXTENSIONS = /\.(mp3|wav|ogg|m4a|aac|flac|webm|mp4|mov|mkv)$/i;

interface MicSession {
    stream: MediaStream;
    context: AudioContext;
    frame: number;
}

export function TapTempoPage() {
    const [taps, setTaps] = useState<number[]>([]);
    const tapsRef = useRef<number[]>([]);
    const [windowChoice, setWindowChoice] = useState<"all" | "4" | "8">("all");
    const [resetChoice, setResetChoice] = useState("2000");
    const [error, setError] = useState<string | null>(null);
    const [notice, setNotice] = useState<string | null>(null);

    const [audioUrl, setAudioUrl] = useState<string | null>(null);
    const [audioName, setAudioName] = useState<string | null>(null);
    const audioFileInputRef = useRef<HTMLInputElement | null>(null);

    const [paste, setPaste] = useState("");

    const [micOn, setMicOn] = useState(false);
    const [micSensitivity, setMicSensitivity] = useState(12); // percent, mapped to an RMS threshold below
    const micRef = useRef<MicSession | null>(null);
    const micStateRef = useRef({ armed: true, lastTapAt: 0 });

    const [metronomeOn, setMetronomeOn] = useState(false);
    const [beatsPerBar, setBeatsPerBar] = useState("4");
    const [volume, setVolume] = useState(50);
    const metronomeContextRef = useRef<AudioContext | null>(null);
    const volumeRef = useRef(volume);
    useEffect(() => {
        volumeRef.current = volume;
    }, [volume]);

    const resetAfterMs = Number(resetChoice);
    const windowOption = windowChoice === "all" ? "all" : Number(windowChoice);

    const stats = useMemo(
        () => computeTapTempo(taps, { window: windowOption, resetAfterMs }),
        [taps, windowOption, resetAfterMs],
    );
    const report = useMemo(() => formatTapTempoReport(stats), [stats]);

    const applyTaps = useCallback((next: number[]) => {
        tapsRef.current = next;
        setTaps(next);
    }, []);

    const recordTap = useCallback(
        (timestampMs: number = performance.now()) => {
            const result = addTap(tapsRef.current, timestampMs, { resetAfterMs });
            if (result.reason) setNotice(result.reason);
            if (result.accepted) {
                setError(null);
                if (!result.reset) setNotice(null);
                applyTaps(result.taps);
            }
        },
        [applyTaps, resetAfterMs],
    );

    // Spacebar tapping, but never while typing or activating another control.
    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.repeat || (event.code !== "Space" && event.key !== " ")) return;
            const target = event.target as HTMLElement | null;
            if (!target) return;
            if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable) return;
            if (target.closest("button, a, [role='combobox'], [role='slider']")) return;
            event.preventDefault();
            recordTap();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [recordTap]);

    // Revoke the audio object URL and stop the microphone when leaving.
    useEffect(() => {
        return () => {
            if (micRef.current) {
                cancelAnimationFrame(micRef.current.frame);
                micRef.current.stream.getTracks().forEach((track) => track.stop());
                void micRef.current.context.close();
                micRef.current = null;
            }
            if (metronomeContextRef.current) {
                void metronomeContextRef.current.close();
                metronomeContextRef.current = null;
            }
        };
    }, []);

    const stopMicrophone = useCallback(() => {
        if (micRef.current) {
            cancelAnimationFrame(micRef.current.frame);
            micRef.current.stream.getTracks().forEach((track) => track.stop());
            void micRef.current.context.close();
            micRef.current = null;
        }
        setMicOn(false);
    }, []);

    const micSensitivityRef = useRef(micSensitivity);
    useEffect(() => {
        micSensitivityRef.current = micSensitivity;
    }, [micSensitivity]);

    const startMicrophone = async () => {
        setError(null);
        setNotice(null);
        if (!navigator.mediaDevices?.getUserMedia) {
            setError("This browser does not expose microphone access. Use the tap button or Space key instead.");
            return;
        }
        let stream: MediaStream;
        try {
            stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        } catch (caught) {
            const name = caught instanceof Error ? caught.name : "";
            if (name === "NotAllowedError") {
                setError("Microphone permission was denied. Allow microphone access in your browser settings, or use the tap button or Space key instead.");
            } else if (name === "NotFoundError") {
                setError("No microphone was found on this device. Use the tap button or Space key instead.");
            } else {
                setError("The microphone could not be opened. Use the tap button or Space key instead.");
            }
            return;
        }
        const context = new AudioContext();
        const source = context.createMediaStreamSource(stream);
        const analyser = context.createAnalyser();
        analyser.fftSize = 2048;
        source.connect(analyser);
        const samples = new Uint8Array(analyser.fftSize);
        micStateRef.current = { armed: true, lastTapAt: 0 };

        const loop = () => {
            analyser.getByteTimeDomainData(samples);
            let sum = 0;
            for (const sample of samples) {
                const value = (sample - 128) / 128;
                sum += value * value;
            }
            const rms = Math.sqrt(sum / samples.length);
            const threshold = micSensitivityRef.current / 100;
            const now = performance.now();
            if (rms >= threshold && micStateRef.current.armed && now - micStateRef.current.lastTapAt > 180) {
                micStateRef.current.armed = false;
                micStateRef.current.lastTapAt = now;
                recordTap(now);
            } else if (rms < threshold * 0.5) {
                micStateRef.current.armed = true;
            }
            if (micRef.current) micRef.current.frame = requestAnimationFrame(loop);
        };
        micRef.current = { stream, context, frame: requestAnimationFrame(loop) };
        setMicOn(true);
        setNotice("Microphone listening: clap or tap a surface in time with the beat. Loud sounds above the sensitivity threshold count as taps.");
    };

    const playClick = useCallback((accent: boolean) => {
        const context = metronomeContextRef.current;
        if (!context) return;
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = "square";
        oscillator.frequency.value = accent ? 1560 : 1040;
        const level = (volumeRef.current / 100) * (accent ? 0.5 : 0.3);
        gain.gain.setValueAtTime(Math.max(level, 0.001), context.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.06);
        oscillator.connect(gain).connect(context.destination);
        oscillator.start();
        oscillator.stop(context.currentTime + 0.07);
    }, []);

    useEffect(() => {
        if (!metronomeOn || stats.bpm === null) return;
        if (!metronomeContextRef.current) {
            metronomeContextRef.current = new AudioContext();
        }
        const context = metronomeContextRef.current;
        void context.resume();
        const perBar = Number(beatsPerBar) || 4;
        let beat = 0;
        playClick(true);
        beat = 1;
        const interval = window.setInterval(() => {
            playClick(beat % perBar === 0);
            beat += 1;
        }, 60000 / stats.bpm);
        return () => window.clearInterval(interval);
    }, [metronomeOn, stats.bpm, beatsPerBar, playClick]);

    const handleAudioFile = (file: File | null) => {
        setError(null);
        if (!file) return;
        if (file.size === 0) {
            setError(`"${file.name}" is empty. Choose a non-empty audio or video file to tap along to.`);
            return;
        }
        const isMedia = file.type.startsWith("audio/") || file.type.startsWith("video/") || AUDIO_VIDEO_EXTENSIONS.test(file.name);
        if (!isMedia) {
            setError(`"${file.name}" does not look like an audio or video file. Choose an audio or video file to tap along to.`);
            return;
        }
        setAudioUrl((previous) => {
            if (previous) URL.revokeObjectURL(previous);
            return URL.createObjectURL(file);
        });
        setAudioName(file.name);
        setNotice("Audio loaded. Press play, then tap the big button (or Space) in time with the beat.");
    };

    const clearAudio = () => {
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        setAudioUrl(null);
        setAudioName(null);
        if (audioFileInputRef.current) audioFileInputRef.current.value = "";
    };

    const reset = () => {
        applyTaps([]);
        setError(null);
        setNotice(null);
        setMetronomeOn(false);
    };

    const loadDemo = () => {
        setError(null);
        setNotice("Example loaded: five taps at exactly 120 BPM. Tap the button yourself to measure a real tempo.");
        applyTaps(demoTaps(120, 5, performance.now()));
    };

    const applyPastedTimestamps = () => {
        try {
            const values = parseTapTimestamps(paste);
            setError(null);
            setNotice(`Calculated a tempo from ${values.length} pasted timestamps.`);
            applyTaps(values);
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : "Those timestamps could not be used.");
        }
    };

    const copyReport = async () => {
        try {
            await navigator.clipboard.writeText(report);
            setNotice("Tempo report copied to the clipboard.");
        } catch {
            setError("Copying failed in this browser. Select the report text below to copy it manually, or download it.");
        }
    };

    const downloadReport = () => {
        downloadBytes(new TextEncoder().encode(report), "tap-tempo.txt", "text/plain");
    };

    return (
        <ToolFrame
            name="Tap Tempo"
            description="Tap in time with the beat (big button, Space key, microphone claps, or along to a file you load) and see the tempo in BPM. Everything stays in this browser."
        >
            <div className="space-y-6">
                <div className="space-y-2 text-center" aria-live="polite">
                    <p className="text-sm text-muted-foreground">
                        {stats.bpm === null ? "No tempo yet" : `${tempoLabel(stats.bpm)} - measured from ${stats.usedIntervalsMs.length} interval${stats.usedIntervalsMs.length === 1 ? "" : "s"}`}
                    </p>
                    <p className="text-6xl font-semibold tabular-nums tracking-tight">
                        {stats.bpm === null ? "--" : stats.bpm.toFixed(1)}
                        <span className="ml-2 text-xl font-normal text-muted-foreground">BPM</span>
                    </p>
                    <p className="text-sm text-muted-foreground">{stats.message}</p>
                </div>

                <Button
                    type="button"
                    className="h-36 w-full text-2xl select-none"
                    aria-label={`Tap here for a beat. ${taps.length} taps recorded so far. You can also press the Space key.`}
                    onClick={() => recordTap()}
                >
                    Tap{taps.length ? ` (${taps.length})` : ""}
                </Button>
                <p className="text-center text-sm text-muted-foreground">
                    Tap evenly at least twice, or tap along with music. Press <kbd className="rounded border px-1 font-mono text-xs">Space</kbd> anywhere on this panel to tap.
                </p>

                <div className="flex flex-wrap gap-2">
                    <Button type="button" variant="outline" onClick={loadDemo}>
                        <Play className="size-4" /> Try a 120 BPM example
                    </Button>
                    <Button type="button" variant="outline" disabled={taps.length === 0} onClick={() => { applyTaps(removeLastTap(tapsRef.current)); setNotice(null); }}>
                        <Undo2 className="size-4" /> Undo last tap
                    </Button>
                    <Button type="button" variant="outline" disabled={taps.length === 0} onClick={reset}>
                        <RotateCcw className="size-4" /> Reset
                    </Button>
                </div>

                {error ? (
                    <p role="alert" className="text-sm text-destructive">{error}</p>
                ) : null}
                {notice ? <p className="text-sm text-muted-foreground">{notice}</p> : null}

                {taps.length > 0 ? (
                    <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3" aria-label="Tempo details">
                        <div className="rounded-lg border p-3">
                            <dt className="text-muted-foreground">Milliseconds per beat</dt>
                            <dd className="font-mono text-lg tabular-nums">{stats.msPerBeat === null ? "-" : Math.round(stats.msPerBeat)}</dd>
                        </div>
                        <div className="rounded-lg border p-3">
                            <dt className="text-muted-foreground">Last interval</dt>
                            <dd className="font-mono text-lg tabular-nums">{stats.lastIntervalMs === null ? "-" : `${Math.round(stats.lastIntervalMs)} ms`}</dd>
                        </div>
                        <div className="rounded-lg border p-3">
                            <dt className="text-muted-foreground">Median interval</dt>
                            <dd className="font-mono text-lg tabular-nums">{stats.medianMs === null ? "-" : `${Math.round(stats.medianMs)} ms`}</dd>
                        </div>
                        <div className="rounded-lg border p-3">
                            <dt className="text-muted-foreground">Consistency</dt>
                            <dd className="font-mono text-lg tabular-nums">{stats.consistencyPercent === null ? "-" : `${Math.round(stats.consistencyPercent)}%`}</dd>
                        </div>
                        <div className="rounded-lg border p-3">
                            <dt className="text-muted-foreground">Intervals used</dt>
                            <dd className="font-mono text-lg tabular-nums">{stats.usedIntervalsMs.length} of {stats.intervalsMs.length}</dd>
                        </div>
                        <div className="rounded-lg border p-3">
                            <dt className="text-muted-foreground">Ignored intervals</dt>
                            <dd className="font-mono text-lg tabular-nums">{stats.ignoredIntervalCount}</dd>
                        </div>
                    </dl>
                ) : (
                    <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                        Nothing tapped yet. Use the big Tap button, press Space, turn on the microphone and clap in time, or load an audio/video file below and tap along while it plays.
                    </p>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="tap-window">Average</Label>
                        <Select value={windowChoice} onValueChange={(value) => setWindowChoice(value as "all" | "4" | "8")}>
                            <SelectTrigger id="tap-window" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All intervals</SelectItem>
                                <SelectItem value="4">Last 4 intervals</SelectItem>
                                <SelectItem value="8">Last 8 intervals</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="tap-reset">Restart after a pause of</Label>
                        <Select value={resetChoice} onValueChange={setResetChoice}>
                            <SelectTrigger id="tap-reset" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="1500">1.5 seconds</SelectItem>
                                <SelectItem value="2000">2 seconds</SelectItem>
                                <SelectItem value="3000">3 seconds</SelectItem>
                                <SelectItem value="5000">5 seconds</SelectItem>
                                <SelectItem value="0">Never</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <fieldset className="space-y-3 rounded-lg border p-4">
                    <legend className="px-1 text-sm font-medium">Tap along to a file</legend>
                    <div className="space-y-2">
                        <Label htmlFor="tap-tempo-file">Audio or video file (played only in this browser)</Label>
                        <Input
                            ref={audioFileInputRef}
                            id="tap-tempo-file"
                            type="file"
                            accept="audio/*,video/*"
                            onChange={(event) => handleAudioFile(event.target.files?.[0] ?? null)}
                        />
                    </div>
                    {audioUrl ? (
                        <div className="space-y-2">
                            <audio controls src={audioUrl} className="w-full" aria-label={`Loaded audio: ${audioName ?? "file"}`} />
                            <div className="flex flex-wrap items-center gap-2">
                                <p className="text-sm text-muted-foreground">{audioName}</p>
                                <Button type="button" variant="outline" size="sm" onClick={clearAudio}>Remove file</Button>
                            </div>
                        </div>
                    ) : null}
                </fieldset>

                <fieldset className="space-y-3 rounded-lg border p-4">
                    <legend className="px-1 text-sm font-medium">Tap with the microphone</legend>
                    <p className="text-sm text-muted-foreground">
                        Clap or tap a surface in time with the beat. Audio is analysed in this browser and never recorded or uploaded.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {micOn ? (
                            <Button type="button" variant="outline" onClick={stopMicrophone}>
                                <MicOff className="size-4" /> Stop microphone
                            </Button>
                        ) : (
                            <Button type="button" variant="outline" onClick={() => void startMicrophone()}>
                                <Mic className="size-4" /> Use microphone for taps
                            </Button>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="mic-sensitivity">Microphone sensitivity: {micSensitivity}%</Label>
                        <Slider
                            id="mic-sensitivity"
                            aria-label="Microphone sensitivity"
                            value={[micSensitivity]}
                            min={2}
                            max={60}
                            step={1}
                            onValueChange={(values) => setMicSensitivity(values[0] ?? 12)}
                        />
                        <p className="text-xs text-muted-foreground">Raise it if quiet claps are missed; lower it if room noise registers as taps.</p>
                    </div>
                </fieldset>

                <fieldset className="space-y-3 rounded-lg border p-4">
                    <legend className="px-1 text-sm font-medium">Metronome at the measured tempo</legend>
                    {metronomeOn ? (
                        <Button type="button" variant="outline" onClick={() => setMetronomeOn(false)}>
                            <Square className="size-4" /> Stop metronome
                        </Button>
                    ) : (
                        <Button type="button" variant="outline" disabled={stats.bpm === null} onClick={() => setMetronomeOn(true)}>
                            <Play className="size-4" /> Play metronome
                        </Button>
                    )}
                    {stats.bpm === null ? <p className="text-sm text-muted-foreground">Tap at least twice first; the metronome then clicks at your measured tempo.</p> : null}
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="beats-per-bar">Accented beat every</Label>
                            <Select value={beatsPerBar} onValueChange={setBeatsPerBar}>
                                <SelectTrigger id="beats-per-bar" className="w-full">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="2">2 beats</SelectItem>
                                    <SelectItem value="3">3 beats</SelectItem>
                                    <SelectItem value="4">4 beats</SelectItem>
                                    <SelectItem value="6">6 beats</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="metronome-volume">Volume: {volume}%</Label>
                            <Slider
                                id="metronome-volume"
                                aria-label="Metronome volume"
                                value={[volume]}
                                min={0}
                                max={100}
                                step={1}
                                onValueChange={(values) => setVolume(values[0] ?? 50)}
                            />
                        </div>
                    </div>
                </fieldset>

                <fieldset className="space-y-3 rounded-lg border p-4">
                    <legend className="px-1 text-sm font-medium">Calculate from pasted tap timestamps</legend>
                    <div className="space-y-2">
                        <Label htmlFor="tap-timestamps">Tap timestamps in milliseconds, comma or space separated</Label>
                        <Textarea
                            id="tap-timestamps"
                            value={paste}
                            onChange={(event) => setPaste(event.target.value)}
                            rows={3}
                            placeholder="0, 500, 1000, 1500"
                        />
                    </div>
                    <Button type="button" variant="outline" onClick={applyPastedTimestamps}>
                        Calculate from timestamps
                    </Button>
                </fieldset>

                {stats.bpm !== null ? (
                    <div className="space-y-3">
                        <div className="flex flex-wrap gap-2">
                            <Button type="button" variant="outline" onClick={() => void copyReport()}>
                                <Copy className="size-4" /> Copy result
                            </Button>
                            <Button type="button" variant="outline" onClick={downloadReport}>
                                <Download className="size-4" /> Download result (.txt)
                            </Button>
                        </div>
                        <Textarea readOnly value={report} rows={8} aria-label="Tempo result" />
                    </div>
                ) : null}
            </div>
        </ToolFrame>
    );
}
