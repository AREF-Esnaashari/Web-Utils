"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Download, Film, Music, RotateCcw, X } from "lucide-react";
import { FileDropZone } from "@/components/tool-kit/file-drop-zone";
import { OperationStatus, type OperationPhase } from "@/components/tool-kit/operation-status";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { VIDEO_SIZE_WARN_BYTES, formatBytes } from "@/lib/files";
import { mediaKindOf } from "@/lib/video-converter";
import {
    DEFAULT_VIDEO_TO_MP3_OPTIONS,
    MP3_BITRATES,
    MP3_CHANNELS_MODES,
    VIDEO_TO_MP3_ACCEPT,
    buildMp3OutputFilename,
    decodePcmWavToFloats,
    preparePcmForMp3,
    validateVideoToMp3File,
    validateVideoToMp3Options,
    type Mp3BitrateKbps,
    type Mp3ChannelsMode,
} from "@/lib/video-to-mp3";
import { disposeMp3Worker, encodePcmToMp3 } from "@/lib/video-to-mp3/process";

const BITRATE_LABELS: Record<Mp3BitrateKbps, string> = {
    64: "64 kbps (Voice / smallest)",
    96: "96 kbps (Compact)",
    128: "128 kbps (Standard)",
    192: "192 kbps (High quality)",
    256: "256 kbps (Very high)",
    320: "320 kbps (Maximum MP3)",
};

const CHANNEL_LABELS: Record<Mp3ChannelsMode, string> = {
    auto: "Auto (match source track)",
    stereo: "Stereo (2 channels)",
    mono: "Mono (1 channel, smaller)",
};

interface EncodedMp3Result {
    url: string;
    fileName: string;
    byteLength: number;
    bitrateKbps: Mp3BitrateKbps;
    channels: 1 | 2;
    sampleRate: number;
    durationSeconds: number;
}

function formatDurationSeconds(seconds: number): string {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const total = Math.round(seconds);
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${mins}:${String(secs).padStart(2, "0")}`;
}

async function decodeMediaFileToPcm(
    file: File,
    signal: AbortSignal,
): Promise<{ channels: Float32Array[]; sampleRate: number }> {
    const rawBuffer = await file.arrayBuffer();
    if (signal.aborted) throw new DOMException("Conversion cancelled.", "AbortError");

    const AudioCtx =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

    if (AudioCtx) {
        const ctx = new AudioCtx();
        try {
            const audioBuffer = await ctx.decodeAudioData(rawBuffer.slice(0));
            if (signal.aborted) throw new DOMException("Conversion cancelled.", "AbortError");
            if (audioBuffer.numberOfChannels <= 0 || audioBuffer.length <= 0) {
                throw new Error("This file has no audio track to convert.");
            }
            const channels = Array.from({ length: audioBuffer.numberOfChannels }, (_, i) =>
                audioBuffer.getChannelData(i),
            );
            return { channels, sampleRate: audioBuffer.sampleRate };
        } catch (caught) {
            if (caught instanceof DOMException && caught.name === "AbortError") throw caught;
            const wavFallback = decodePcmWavToFloats(new Uint8Array(rawBuffer));
            if (wavFallback) return wavFallback;
            throw new Error(
                "Could not extract an audio track from this file. Check that it contains audio and uses a codec supported by your browser (MP4/AAC, WebM/Opus, MOV, WAV, M4A, MP3, OGG).",
            );
        } finally {
            void ctx.close();
        }
    }

    const wavFallback = decodePcmWavToFloats(new Uint8Array(rawBuffer));
    if (wavFallback) return wavFallback;
    throw new Error("Web Audio API is unavailable in this browser. Try Chrome, Edge, Firefox, or Safari.");
}

export function VideoToMp3Page({
    name = "Video To MP3",
    description = "Extract the audio track from a video or audio file and encode it as a standard MP3 in your browser. Files stay on this device.",
}: { name?: string; description?: string } = {}) {
    const [file, setFile] = useState<File | null>(null);
    const [inputUrl, setInputUrl] = useState<string | null>(null);
    const [sourceDuration, setSourceDuration] = useState<number | null>(null);

    const [bitrateKbps, setBitrateKbps] = useState<Mp3BitrateKbps>(DEFAULT_VIDEO_TO_MP3_OPTIONS.bitrateKbps);
    const [channelsMode, setChannelsMode] = useState<Mp3ChannelsMode>(DEFAULT_VIDEO_TO_MP3_OPTIONS.channelsMode);
    const [normalize, setNormalize] = useState<boolean>(DEFAULT_VIDEO_TO_MP3_OPTIONS.normalize);
    const [trimStartText, setTrimStartText] = useState("");
    const [trimEndText, setTrimEndText] = useState("");

    const [phase, setPhase] = useState<OperationPhase>("idle");
    const [progress, setProgress] = useState<number | undefined>(undefined);
    const [statusMessage, setStatusMessage] = useState<string | undefined>(undefined);
    const [elapsedMs, setElapsedMs] = useState<number | undefined>(undefined);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<EncodedMp3Result | null>(null);

    const inputUrlRef = useRef<string | null>(null);
    const outputUrlRef = useRef<string | null>(null);
    const abortRef = useRef<AbortController | null>(null);

    const revokeResult = useCallback(() => {
        if (outputUrlRef.current) {
            URL.revokeObjectURL(outputUrlRef.current);
            outputUrlRef.current = null;
        }
        setResult(null);
    }, []);

    useEffect(() => {
        return () => {
            abortRef.current?.abort();
            if (inputUrlRef.current) URL.revokeObjectURL(inputUrlRef.current);
            if (outputUrlRef.current) URL.revokeObjectURL(outputUrlRef.current);
            disposeMp3Worker();
        };
    }, []);

    const fileValidation = useMemo(() => (file ? validateVideoToMp3File(file) : null), [file]);
    const inputKind = useMemo(() => (file ? mediaKindOf(file) : null), [file]);

    const parsedTrim = useMemo(() => {
        const startRaw = trimStartText.trim();
        const endRaw = trimEndText.trim();
        const trimStartSec = startRaw === "" ? 0 : Number(startRaw);
        const trimEndSec = endRaw === "" ? null : Number(endRaw);
        return { trimStartSec, trimEndSec };
    }, [trimEndText, trimStartText]);

    const optionsValidation = useMemo(() => {
        if (!file) return null;
        try {
            validateVideoToMp3Options(
                {
                    bitrateKbps,
                    channelsMode,
                    normalize,
                    trimStartSec: parsedTrim.trimStartSec,
                    trimEndSec: parsedTrim.trimEndSec,
                },
                sourceDuration ?? undefined,
            );
            return null;
        } catch (caught) {
            return caught instanceof Error ? caught.message : "Check your MP3 options.";
        }
    }, [bitrateKbps, channelsMode, file, normalize, parsedTrim, sourceDuration]);

    const chooseFile = (next: File) => {
        abortRef.current?.abort();
        if (inputUrlRef.current) URL.revokeObjectURL(inputUrlRef.current);
        revokeResult();

        const validationError = validateVideoToMp3File(next);
        const url = validationError ? null : URL.createObjectURL(next);
        inputUrlRef.current = url;

        setFile(next);
        setInputUrl(url);
        setSourceDuration(null);
        setTrimStartText("");
        setTrimEndText("");
        setPhase("idle");
        setProgress(undefined);
        setStatusMessage(undefined);
        setElapsedMs(undefined);
        setError(validationError);
    };

    const clearAll = () => {
        abortRef.current?.abort();
        if (inputUrlRef.current) {
            URL.revokeObjectURL(inputUrlRef.current);
            inputUrlRef.current = null;
        }
        revokeResult();
        setFile(null);
        setInputUrl(null);
        setSourceDuration(null);
        setTrimStartText("");
        setTrimEndText("");
        setPhase("idle");
        setProgress(undefined);
        setStatusMessage(undefined);
        setElapsedMs(undefined);
        setError(null);
    };

    const cancelConversion = () => {
        abortRef.current?.abort();
    };

    const convertToMp3 = async () => {
        if (!file) {
            setError("Choose a video or audio file first.");
            return;
        }
        const fErr = validateVideoToMp3File(file);
        if (fErr) {
            setError(fErr);
            setPhase("failed");
            return;
        }

        let validatedOptions;
        try {
            validatedOptions = validateVideoToMp3Options(
                {
                    bitrateKbps,
                    channelsMode,
                    normalize,
                    trimStartSec: parsedTrim.trimStartSec,
                    trimEndSec: parsedTrim.trimEndSec,
                },
                sourceDuration ?? undefined,
            );
        } catch (caught) {
            const msg = caught instanceof Error ? caught.message : "Invalid conversion settings.";
            setError(msg);
            setPhase("failed");
            return;
        }

        abortRef.current?.abort();
        const controller = new AbortController();
        abortRef.current = controller;
        revokeResult();

        const startedAt = performance.now();
        setError(null);
        setElapsedMs(undefined);
        setPhase("loading");
        setProgress(0.05);
        setStatusMessage("Decoding audio track locally...");

        try {
            const decoded = await decodeMediaFileToPcm(file, controller.signal);
            if (controller.signal.aborted) throw new DOMException("Conversion cancelled.", "AbortError");

            setPhase("processing");
            setProgress(0.15);
            setStatusMessage("Preparing PCM audio samples...");

            const pcm = preparePcmForMp3(decoded.channels, decoded.sampleRate, validatedOptions);
            const encoded = await encodePcmToMp3(
                {
                    channels: pcm.channels,
                    sampleRate: pcm.sampleRate,
                    bitrateKbps: validatedOptions.bitrateKbps,
                    frameCount: pcm.frameCount,
                    leftBuffer: pcm.leftBuffer,
                    rightBuffer: pcm.rightBuffer,
                },
                {
                    signal: controller.signal,
                    onProgress: (info) => {
                        setProgress(0.15 + info.progress * 0.85);
                        setStatusMessage(info.message);
                    },
                },
            );

            const mp3Blob = new Blob([encoded.mp3Buffer], { type: "audio/mpeg" });
            const outUrl = URL.createObjectURL(mp3Blob);
            outputUrlRef.current = outUrl;

            const outFileName = buildMp3OutputFilename(file.name, encoded.bitrateKbps);
            setResult({
                url: outUrl,
                fileName: outFileName,
                byteLength: encoded.byteLength,
                bitrateKbps: encoded.bitrateKbps,
                channels: encoded.channels,
                sampleRate: encoded.sampleRate,
                durationSeconds: encoded.durationSeconds,
            });
            setProgress(1);
            setElapsedMs(performance.now() - startedAt);
            setPhase("completed");
            setStatusMessage(`Encoded ${outFileName} (${formatBytes(encoded.byteLength)}).`);
        } catch (caught) {
            if (
                controller.signal.aborted ||
                (caught instanceof DOMException && caught.name === "AbortError") ||
                (caught instanceof Error && caught.name === "WorkerCancelledError")
            ) {
                setPhase("cancelled");
                setProgress(undefined);
                setStatusMessage("MP3 conversion cancelled.");
                setError(null);
            } else {
                const message = caught instanceof Error ? caught.message : "Could not convert this file to MP3.";
                setPhase("failed");
                setProgress(undefined);
                setError(message);
                setStatusMessage(undefined);
            }
        } finally {
            abortRef.current = null;
        }
    };

    const busy = phase === "loading" || phase === "processing";
    const activeError = error ?? fileValidation ?? optionsValidation;

    return (
        <ToolFrame
            name={name}
            description={description}
        >
            <div className="space-y-5">
                {!file ? (
                    <FileDropZone
                        accept={VIDEO_TO_MP3_ACCEPT}
                        label="Drop a video or audio file here, or click to choose"
                        description="MP4, WebM, MOV, MKV, WAV, M4A, OGG, FLAC, or MP3. Encoded locally in a Web Worker — never uploaded."
                        icon={<Music className="size-8 text-muted-foreground" />}
                        warnBytes={VIDEO_SIZE_WARN_BYTES}
                        onFile={chooseFile}
                    />
                ) : (
                    <div className="space-y-4">
                        {/* Selected file summary */}
                        <div className="flex flex-wrap items-center gap-2 rounded-lg border bg-muted/20 px-3 py-2">
                            {inputKind === "audio" ? (
                                <Music className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                            ) : (
                                <Film className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                            )}
                            <span className="min-w-0 flex-1 truncate text-sm font-medium">{file.name}</span>
                            <span className="text-xs tabular-nums text-muted-foreground">
                                {file.type || "media"} · {formatBytes(file.size)}
                                {sourceDuration ? ` · ${formatDurationSeconds(sourceDuration)}` : ""}
                            </span>
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon-sm"
                                onClick={clearAll}
                                disabled={busy}
                                title="Remove file"
                            >
                                <X className="size-3.5" />
                                <span className="sr-only">Remove file</span>
                            </Button>
                        </div>

                        {/* Source preview player */}
                        {inputUrl && !fileValidation ? (
                            inputKind === "audio" ? (
                                <audio
                                    src={inputUrl}
                                    controls
                                    className="w-full"
                                    aria-label="Source audio preview"
                                    onLoadedMetadata={(event) => {
                                        const dur = event.currentTarget.duration;
                                        if (Number.isFinite(dur) && dur > 0) setSourceDuration(dur);
                                    }}
                                />
                            ) : (
                                <video
                                    src={inputUrl}
                                    controls
                                    playsInline
                                    className="max-h-64 w-full rounded-lg bg-black"
                                    aria-label="Source video preview"
                                    onLoadedMetadata={(event) => {
                                        const dur = event.currentTarget.duration;
                                        if (Number.isFinite(dur) && dur > 0) setSourceDuration(dur);
                                    }}
                                />
                            )
                        ) : null}

                        {/* Conversion options */}
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-1.5">
                                <Label htmlFor="mp3-bitrate">MP3 bitrate</Label>
                                <Select
                                    value={String(bitrateKbps)}
                                    onValueChange={(value) => {
                                        setBitrateKbps(Number(value) as Mp3BitrateKbps);
                                        revokeResult();
                                    }}
                                >
                                    <SelectTrigger id="mp3-bitrate" aria-label="MP3 bitrate" className="w-full" disabled={busy}>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {MP3_BITRATES.map((rate) => (
                                            <SelectItem key={rate} value={String(rate)}>
                                                {BITRATE_LABELS[rate]}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="mp3-channels">Audio channels</Label>
                                <Select
                                    value={channelsMode}
                                    onValueChange={(value) => {
                                        setChannelsMode(value as Mp3ChannelsMode);
                                        revokeResult();
                                    }}
                                >
                                    <SelectTrigger id="mp3-channels" aria-label="Audio channels" className="w-full" disabled={busy}>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {MP3_CHANNELS_MODES.map((mode) => (
                                            <SelectItem key={mode} value={mode}>
                                                {CHANNEL_LABELS[mode]}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="mp3-trim-start">Start time (seconds)</Label>
                                <Input
                                    id="mp3-trim-start"
                                    type="number"
                                    min={0}
                                    step={0.1}
                                    placeholder="0"
                                    value={trimStartText}
                                    disabled={busy}
                                    onChange={(event) => {
                                        setTrimStartText(event.target.value);
                                        setError(null);
                                        revokeResult();
                                    }}
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="mp3-trim-end">End time (seconds)</Label>
                                <Input
                                    id="mp3-trim-end"
                                    type="number"
                                    min={0.1}
                                    step={0.1}
                                    placeholder={sourceDuration ? sourceDuration.toFixed(1) : "Full length"}
                                    value={trimEndText}
                                    disabled={busy}
                                    onChange={(event) => {
                                        setTrimEndText(event.target.value);
                                        setError(null);
                                        revokeResult();
                                    }}
                                />
                            </div>

                            <div className="flex items-center justify-between gap-4 rounded-lg border px-3 py-2 sm:col-span-2">
                                <div>
                                    <Label htmlFor="mp3-normalize">Peak normalize audio (-1 dBFS)</Label>
                                    <p className="text-[11px] text-muted-foreground">
                                        Boosts quiet audio tracks evenly without clipping.
                                    </p>
                                </div>
                                <Switch
                                    id="mp3-normalize"
                                    checked={normalize}
                                    disabled={busy}
                                    onCheckedChange={(checked) => {
                                        setNormalize(checked);
                                        revokeResult();
                                    }}
                                />
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap items-center gap-2">
                            <Button
                                type="button"
                                onClick={() => void convertToMp3()}
                                disabled={busy || Boolean(fileValidation) || Boolean(optionsValidation)}
                            >
                                <Music className="mr-1.5 size-4" />
                                {busy ? "Converting..." : "Convert to MP3"}
                            </Button>
                            <Button type="button" variant="outline" onClick={clearAll} disabled={busy}>
                                <RotateCcw className="mr-1.5 size-4" />
                                Start over
                            </Button>
                        </div>
                    </div>
                )}

                {activeError ? (
                    <p
                        role="alert"
                        className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive"
                    >
                        {activeError}
                    </p>
                ) : null}

                <OperationStatus
                    phase={phase}
                    progress={progress}
                    message={statusMessage}
                    elapsedMs={elapsedMs}
                    error={phase === "failed" ? (error ?? undefined) : undefined}
                    onCancel={busy ? cancelConversion : undefined}
                    onRetry={phase === "failed" && file ? () => void convertToMp3() : undefined}
                />

                {/* Encoded MP3 output */}
                <div aria-live="polite">
                    {result ? (
                        <div className="space-y-3 rounded-xl border bg-muted/10 p-4">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                                    MP3 Output
                                </span>
                                <span className="min-w-0 flex-1 truncate text-sm font-medium">{result.fileName}</span>
                                <span className="text-xs tabular-nums text-muted-foreground">
                                    {result.bitrateKbps} kbps · {result.channels === 1 ? "Mono" : "Stereo"} ·{" "}
                                    {result.sampleRate.toLocaleString("en-US")} Hz ·{" "}
                                    {formatDurationSeconds(result.durationSeconds)} · {formatBytes(result.byteLength)}
                                </span>
                            </div>

                            <audio
                                src={result.url}
                                controls
                                className="w-full"
                                aria-label="Converted MP3 audio preview"
                            />

                            <Button asChild>
                                <a href={result.url} download={result.fileName}>
                                    <Download className="mr-1.5 size-4" />
                                    Download {result.fileName}
                                </a>
                            </Button>
                        </div>
                    ) : null}
                </div>
            </div>
        </ToolFrame>
    );
}
