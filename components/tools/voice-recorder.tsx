"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
    Download,
    Mic,
    Pause,
    Play,
    RefreshCw,
    ShieldCheck,
    Square,
    Trash2,
    Volume2,
} from "lucide-react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
    AUDIO_RECORDER_MIME_CANDIDATES,
    analyzeAudioSamples,
    buildAudioTrackConstraints,
    describeMediaError,
    formatDurationMs,
    normalizeMediaDevices,
    pickSupportedMime,
    type AudioMeterStats,
    type NormalizedDeviceInventory,
} from "@/lib/media-devices";
import { formatBytes } from "@/lib/screen-recorder";
import {
    downsampleWaveform,
    encodePcmWav,
    voiceRecordingFilename,
    type VoiceExportFormat,
} from "@/lib/voice-recorder";

interface VoiceClip {
    id: string;
    url: string;
    filename: string;
    mimeType: string;
    size: number;
    durationMs: number;
    waveform: number[];
    createdAt: string;
}

const EMPTY_INVENTORY: NormalizedDeviceInventory = {
    cameras: [],
    microphones: [],
    speakers: [],
    labelsUnlocked: false,
};

const LIVE_BAR_COUNT = 36;

export function VoiceRecorderPage() {
    const [inventory, setInventory] = useState<NormalizedDeviceInventory>(EMPTY_INVENTORY);
    const [selectedMicId, setSelectedMicId] = useState<string>("default");
    const [activeMicName, setActiveMicName] = useState<string>("");
    const [echoCancellation, setEchoCancellation] = useState(true);
    const [noiseSuppression, setNoiseSuppression] = useState(true);
    const [autoGainControl, setAutoGainControl] = useState(true);
    const [exportFormat, setExportFormat] = useState<VoiceExportFormat>("wav");

    const [status, setStatus] = useState<"idle" | "recording" | "paused">("idle");
    const [elapsedMs, setElapsedMs] = useState(0);
    const [meter, setMeter] = useState<AudioMeterStats | null>(null);
    const [liveBars, setLiveBars] = useState<number[]>(() =>
        Array.from({ length: LIVE_BAR_COUNT }, () => 0.06),
    );
    const [clips, setClips] = useState<VoiceClip[]>([]);
    const [converting, setConverting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const streamRef = useRef<MediaStream | null>(null);
    const recorderRef = useRef<MediaRecorder | null>(null);
    const audioContextRef = useRef<AudioContext | null>(null);
    const rafRef = useRef<number | null>(null);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const elapsedAccumRef = useRef<number>(0);
    const lastResumedAtRef = useRef<number>(0);
    const chunksRef = useRef<Blob[]>([]);
    const clipsRef = useRef<VoiceClip[]>([]);
    const statusRef = useRef<"idle" | "recording" | "paused">("idle");
    const requestIdRef = useRef(0);

    useEffect(() => {
        clipsRef.current = clips;
    }, [clips]);

    useEffect(() => {
        statusRef.current = status;
    }, [status]);

    const refreshDevices = useCallback(async () => {
        if (typeof navigator === "undefined" || !navigator.mediaDevices?.enumerateDevices) return;
        try {
            const list = await navigator.mediaDevices.enumerateDevices();
            setInventory(normalizeMediaDevices(list));
        } catch {
            // Ignore pre-permission device enumeration rejections.
        }
    }, []);

    const cleanupCapture = useCallback(() => {
        requestIdRef.current += 1;
        if (timerRef.current !== null) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
        if (rafRef.current !== null) {
            cancelAnimationFrame(rafRef.current);
            rafRef.current = null;
        }
        if (audioContextRef.current) {
            void audioContextRef.current.close();
            audioContextRef.current = null;
        }
        streamRef.current?.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        recorderRef.current = null;
        setActiveMicName("");
        setMeter(null);
    }, []);

    useEffect(() => {
        void refreshDevices();
        const mediaDevices = typeof navigator !== "undefined" ? navigator.mediaDevices : undefined;
        if (!mediaDevices?.addEventListener) return;
        const onChange = () => void refreshDevices();
        mediaDevices.addEventListener("devicechange", onChange);
        return () => mediaDevices.removeEventListener("devicechange", onChange);
    }, [refreshDevices]);

    useEffect(() => {
        return () => {
            const rec = recorderRef.current;
            if (rec && rec.state !== "inactive") {
                rec.onstop = null;
                rec.stop();
            }
            cleanupCapture();
            for (const clip of clipsRef.current) {
                URL.revokeObjectURL(clip.url);
            }
        };
    }, [cleanupCapture]);

    const buildClipFromBlob = useCallback(
        async (rawBlob: Blob, nativeMime: string, durationMs: number): Promise<VoiceClip> => {
            const now = new Date();
            let finalBlob = rawBlob;
            let finalMime = nativeMime;
            let waveform = Array.from({ length: 48 }, () => 0.15);

            if (typeof AudioContext !== "undefined") {
                const decodeCtx = new AudioContext();
                try {
                    const buffer = await decodeCtx.decodeAudioData(await rawBlob.arrayBuffer());
                    const channels = Array.from({ length: buffer.numberOfChannels }, (_, i) =>
                        buffer.getChannelData(i),
                    );
                    if (channels.length > 0 && channels[0].length > 0) {
                        waveform = downsampleWaveform(channels[0], 48);
                        if (exportFormat === "wav") {
                            const wavBytes = encodePcmWav(channels, buffer.sampleRate);
                            finalBlob = new Blob([wavBytes as BlobPart], { type: "audio/wav" });
                            finalMime = "audio/wav";
                        }
                    }
                } catch {
                    // Fall back to native recorded blob if browser cannot decode its own container.
                } finally {
                    void decodeCtx.close();
                }
            }

            const filename = voiceRecordingFilename(
                finalMime === "audio/wav" ? "wav" : "native",
                finalMime,
                now,
            );
            return {
                id: `${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
                url: URL.createObjectURL(finalBlob),
                filename,
                mimeType: finalMime,
                size: finalBlob.size,
                durationMs,
                waveform,
                createdAt: now.toLocaleTimeString(),
            };
        },
        [exportFormat],
    );

    const startRecording = async () => {
        setError(null);
        if (
            typeof navigator === "undefined" ||
            typeof MediaRecorder === "undefined" ||
            !navigator.mediaDevices?.getUserMedia
        ) {
            setError(describeMediaError({ name: "NotSupportedError" }, "microphone").description);
            return;
        }

        const requestId = requestIdRef.current + 1;
        requestIdRef.current = requestId;
        let stream: MediaStream | null = null;
        try {
            stream = await navigator.mediaDevices.getUserMedia({
                video: false,
                audio: buildAudioTrackConstraints({
                    deviceId: selectedMicId === "default" ? undefined : selectedMicId,
                    echoCancellation,
                    noiseSuppression,
                    autoGainControl,
                }),
            });
            if (requestIdRef.current !== requestId) {
                stream.getTracks().forEach((track) => track.stop());
                return;
            }
            streamRef.current = stream;
            const track = stream.getAudioTracks()[0];
            if (!track) throw new Error("No audio track was returned by the microphone.");
            setActiveMicName(track.label || "Microphone");
            const settings = track.getSettings();
            if (settings.deviceId) setSelectedMicId(settings.deviceId);
            void refreshDevices();

            const mimeType = pickSupportedMime(AUDIO_RECORDER_MIME_CANDIDATES, (candidate) =>
                MediaRecorder.isTypeSupported(candidate),
            );
            const recorder = mimeType
                ? new MediaRecorder(stream, { mimeType })
                : new MediaRecorder(stream);
            recorderRef.current = recorder;
            chunksRef.current = [];
            elapsedAccumRef.current = 0;
            lastResumedAtRef.current = Date.now();
            setElapsedMs(0);

            recorder.ondataavailable = (event) => {
                if (event.data.size > 0) chunksRef.current.push(event.data);
            };

            recorder.onstop = () => {
                const activeElapsed =
                    statusRef.current === "recording"
                        ? elapsedAccumRef.current + (Date.now() - lastResumedAtRef.current)
                        : elapsedAccumRef.current;
                const recordedChunks = chunksRef.current;
                chunksRef.current = [];
                cleanupCapture();
                setStatus("idle");

                if (!recordedChunks.length) return;
                const actualMime = recorder.mimeType || mimeType || "audio/webm";
                const rawBlob = new Blob(recordedChunks, { type: actualMime });
                setConverting(true);
                void buildClipFromBlob(rawBlob, actualMime, activeElapsed)
                    .then((clip) => {
                        setClips((prev) => [clip, ...prev]);
                    })
                    .catch((err) => {
                        setError(
                            err instanceof Error
                                ? err.message
                                : "Could not finalize voice recording.",
                        );
                    })
                    .finally(() => setConverting(false));
            };

            if (typeof AudioContext !== "undefined") {
                const ctx = new AudioContext();
                audioContextRef.current = ctx;
                const source = ctx.createMediaStreamSource(stream);
                const analyser = ctx.createAnalyser();
                analyser.fftSize = 1024;
                source.connect(analyser);
                const buffer = new Float32Array(analyser.fftSize);

                const tick = () => {
                    if (!streamRef.current || requestIdRef.current !== requestId) return;
                    analyser.getFloatTimeDomainData(buffer);
                    const stats = analyzeAudioSamples(buffer);
                    setMeter(stats);
                    if (statusRef.current === "recording") {
                        const barLevel = Math.max(0.06, Math.min(1, stats.percent / 100));
                        setLiveBars((prev) => [...prev.slice(1), barLevel]);
                    }
                    rafRef.current = requestAnimationFrame(tick);
                };
                rafRef.current = requestAnimationFrame(tick);
            }

            recorder.start(250);
            setStatus("recording");
            timerRef.current = setInterval(() => {
                if (statusRef.current === "recording") {
                    setElapsedMs(elapsedAccumRef.current + (Date.now() - lastResumedAtRef.current));
                }
            }, 200);
        } catch (err) {
            stream?.getTracks().forEach((track) => track.stop());
            if (requestIdRef.current === requestId) {
                cleanupCapture();
                setStatus("idle");
                setError(describeMediaError(err, "microphone").description);
            }
        }
    };

    const togglePause = () => {
        const rec = recorderRef.current;
        if (!rec) return;
        if (rec.state === "recording") {
            rec.pause();
            elapsedAccumRef.current += Date.now() - lastResumedAtRef.current;
            setElapsedMs(elapsedAccumRef.current);
            setStatus("paused");
        } else if (rec.state === "paused") {
            rec.resume();
            lastResumedAtRef.current = Date.now();
            setStatus("recording");
        }
    };

    const stopRecording = () => {
        const rec = recorderRef.current;
        if (rec && rec.state !== "inactive") {
            rec.stop();
        }
    };

    const deleteClip = (id: string) => {
        setClips((prev) => {
            const target = prev.find((c) => c.id === id);
            if (target) URL.revokeObjectURL(target.url);
            return prev.filter((c) => c.id !== id);
        });
    };

    const clearClips = () => {
        for (const clip of clips) {
            URL.revokeObjectURL(clip.url);
        }
        setClips([]);
    };

    return (
        <ToolFrame
            name="Voice Recorder"
            description="Record voice memos, podcasts, or microphone audio directly in your browser with live waveform visualization, pause/resume, and WAV or WebM/OGG download."
            gridClassName="grid-cols-[minmax(0,1fr)_minmax(0,56rem)_minmax(0,1fr)]"
        >
            <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                        {status === "idle" ? (
                            <Button type="button" onClick={() => void startRecording()}>
                                <Mic className="size-4" aria-hidden />
                                Start Recording
                            </Button>
                        ) : (
                            <>
                                <Button type="button" variant="outline" onClick={togglePause}>
                                    {status === "paused" ? (
                                        <>
                                            <Play className="size-4" aria-hidden />
                                            Resume
                                        </>
                                    ) : (
                                        <>
                                            <Pause className="size-4" aria-hidden />
                                            Pause
                                        </>
                                    )}
                                </Button>
                                <Button type="button" variant="destructive" onClick={stopRecording}>
                                    <Square className="size-4" aria-hidden />
                                    Stop & Save
                                </Button>
                            </>
                        )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        {activeMicName && <Badge variant="outline">{activeMicName}</Badge>}
                        <Badge variant={status === "recording" ? "destructive" : "secondary"} className="font-mono">
                            {status === "idle"
                                ? "Ready"
                                : `${status === "paused" ? "Paused" : "REC"} · ${formatDurationMs(elapsedMs)}`}
                        </Badge>
                        <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            disabled={status !== "idle"}
                            onClick={() => void refreshDevices()}
                        >
                            <RefreshCw className="size-3.5" aria-hidden />
                            Refresh Mics
                        </Button>
                    </div>
                </div>

                {error && (
                    <div
                        role="alert"
                        className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                    >
                        {error}
                    </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="min-w-0 space-y-1.5">
                        <Label htmlFor="voice-mic-select">
                            Microphone ({inventory.microphones.length} detected)
                        </Label>
                        <Select
                            value={selectedMicId}
                            disabled={status !== "idle"}
                            onValueChange={setSelectedMicId}
                        >
                            <SelectTrigger id="voice-mic-select" className="w-full">
                                <SelectValue placeholder="Default Microphone" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="default">Default Microphone</SelectItem>
                                {inventory.microphones.map((mic) => (
                                    <SelectItem
                                        key={mic.deviceId || `mic-${mic.index}`}
                                        value={mic.deviceId || `__unlabeled-${mic.index}`}
                                        disabled={!mic.deviceId}
                                    >
                                        {mic.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="min-w-0 space-y-1.5">
                        <Label htmlFor="voice-export-format">Export Format</Label>
                        <Select
                            value={exportFormat}
                            disabled={status !== "idle"}
                            onValueChange={(v) => setExportFormat(v as VoiceExportFormat)}
                        >
                            <SelectTrigger id="voice-export-format" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="wav">WAV (16-bit PCM, universal)</SelectItem>
                                <SelectItem value="native">Browser Native (WebM / OGG)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-3 rounded-xl border bg-muted/20 p-3 sm:grid-cols-3">
                    <div className="flex items-center gap-2">
                        <Switch
                            id="voice-echo"
                            disabled={status !== "idle"}
                            checked={echoCancellation}
                            onCheckedChange={setEchoCancellation}
                        />
                        <Label htmlFor="voice-echo" className="cursor-pointer text-xs">
                            Echo cancellation
                        </Label>
                    </div>
                    <div className="flex items-center gap-2">
                        <Switch
                            id="voice-noise"
                            disabled={status !== "idle"}
                            checked={noiseSuppression}
                            onCheckedChange={setNoiseSuppression}
                        />
                        <Label htmlFor="voice-noise" className="cursor-pointer text-xs">
                            Noise suppression
                        </Label>
                    </div>
                    <div className="flex items-center gap-2">
                        <Switch
                            id="voice-agc"
                            disabled={status !== "idle"}
                            checked={autoGainControl}
                            onCheckedChange={setAutoGainControl}
                        />
                        <Label htmlFor="voice-agc" className="cursor-pointer text-xs">
                            Auto gain control
                        </Label>
                    </div>
                </div>

                <div className="space-y-3 rounded-xl border bg-muted/20 p-4">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="flex items-center gap-1.5 font-medium text-foreground">
                            <Volume2 className="size-3.5" aria-hidden />
                            Live Input Waveform
                        </span>
                        <span className="font-mono">
                            {meter ? `${meter.decibels} dBFS` : status === "idle" ? "Idle" : "0 dBFS"}
                        </span>
                    </div>

                    <div className="flex h-24 items-end gap-1 rounded-lg border bg-background p-3">
                        {liveBars.map((level, idx) => (
                            <div
                                key={idx}
                                className={`flex-1 rounded-full transition-all duration-75 ${
                                    status === "recording" ? "bg-primary" : "bg-muted-foreground/30"
                                }`}
                                style={{ height: `${Math.round(level * 100)}%` }}
                            />
                        ))}
                    </div>
                </div>

                <section className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="text-sm font-semibold">
                            Recordings ({clips.length}){converting ? " · Encoding WAV…" : ""}
                        </h2>
                        {clips.length > 0 && (
                            <Button type="button" size="sm" variant="ghost" onClick={clearClips}>
                                <Trash2 className="size-3.5" aria-hidden />
                                Clear All
                            </Button>
                        )}
                    </div>

                    {clips.length === 0 ? (
                        <div className="rounded-xl border border-dashed p-6 text-center text-xs text-muted-foreground">
                            Click <strong>Start Recording</strong> to capture audio locally. Finished recordings appear here with waveform preview and download.
                        </div>
                    ) : (
                        <ul className="space-y-3">
                            {clips.map((clip) => (
                                <li key={clip.id} className="space-y-3 rounded-xl border bg-muted/20 p-4">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div className="min-w-0">
                                            <p className="truncate font-mono text-xs font-semibold">
                                                {clip.filename}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {clip.createdAt} · {formatDurationMs(clip.durationMs)} ·{" "}
                                                {formatBytes(clip.size)}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Button asChild size="sm" className="h-8 text-xs">
                                                <a href={clip.url} download={clip.filename}>
                                                    <Download className="size-3.5" aria-hidden />
                                                    Download
                                                </a>
                                            </Button>
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="ghost"
                                                aria-label={`Delete ${clip.filename}`}
                                                className="h-8 px-2"
                                                onClick={() => deleteClip(clip.id)}
                                            >
                                                <Trash2 className="size-3.5" aria-hidden />
                                            </Button>
                                        </div>
                                    </div>

                                    <svg
                                        viewBox={`0 0 ${clip.waveform.length * 4} 32`}
                                        className="h-8 w-full rounded bg-background px-1"
                                        preserveAspectRatio="none"
                                        aria-hidden
                                    >
                                        {clip.waveform.map((v, i) => {
                                            const h = Math.max(2, Math.round(v * 28));
                                            const y = Math.round((32 - h) / 2);
                                            return (
                                                <rect
                                                    key={i}
                                                    x={i * 4}
                                                    y={y}
                                                    width={2.5}
                                                    height={h}
                                                    rx={1}
                                                    className="fill-primary/70"
                                                />
                                            );
                                        })}
                                    </svg>

                                    <audio controls src={clip.url} className="w-full" />
                                </li>
                            ))}
                        </ul>
                    )}
                </section>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <ShieldCheck className="size-4 text-emerald-600 dark:text-emerald-400" aria-hidden />
                    Microphone audio and exported WAV/WebM files stay strictly inside your browser tab.
                </div>
            </div>
        </ToolFrame>
    );
}
