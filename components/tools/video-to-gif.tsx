"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Download, Film, RotateCcw } from "lucide-react";
import { FileDropZone } from "@/components/shared/file-drop-zone";
import { OperationStatus, type OperationPhase } from "@/components/shared/operation-status";
import { ToolFrame } from "@/components/tools/_frame";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { downloadBytes } from "@/components/offline/download";
import { VIDEO_SIZE_WARN_BYTES, formatBytes } from "@/lib/files";
import {
    GIF_MAX_FPS,
    GIF_MAX_SECONDS,
    GIF_MAX_WIDTH,
    GIF_MIN_FPS,
    GIF_MIN_WIDTH,
    frameTimestamps,
    framesToGif,
    gifFileName,
    normalizeVideoToGifOptions,
    outputSizeFor,
    validateVideoFile,
} from "@/lib/video/gif";

function seekVideo(video: HTMLVideoElement, time: number): Promise<void> {
    return new Promise((resolve, reject) => {
        const limit = Math.max(0, (video.duration || time) - 0.001);
        const target = Math.max(0, Math.min(time, limit));
        if (video.readyState >= 2 && Math.abs(video.currentTime - target) < 0.0005) {
            resolve();
            return;
        }
        const cleanup = () => {
            video.removeEventListener("seeked", handleSeeked);
            video.removeEventListener("error", handleError);
            window.clearTimeout(timer);
        };
        const handleSeeked = () => {
            cleanup();
            resolve();
        };
        const handleError = () => {
            cleanup();
            reject(new Error("This browser could not decode the video."));
        };
        const timer = window.setTimeout(() => {
            cleanup();
            reject(new Error("Seeking the video timed out. Try a shorter clip."));
        }, 15000);
        video.addEventListener("seeked", handleSeeked);
        video.addEventListener("error", handleError);
        video.currentTime = target;
    });
}

function nextTask(): Promise<void> {
    return new Promise((resolve) => window.setTimeout(resolve, 0));
}

export function VideoToGifPage() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const videoUrlRef = useRef<string | null>(null);
    const resultUrlRef = useRef<string | null>(null);
    const cancelRef = useRef(false);

    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const [fileName, setFileName] = useState("");
    const [duration, setDuration] = useState(0);
    const [sourceSize, setSourceSize] = useState({ width: 0, height: 0 });
    const [start, setStart] = useState("0");
    const [end, setEnd] = useState("5");
    const [fps, setFps] = useState("12");
    const [width, setWidth] = useState("480");
    const [loop, setLoop] = useState(true);
    const [dropKey, setDropKey] = useState(0);
    const [phase, setPhase] = useState<OperationPhase>("idle");
    const [progress, setProgress] = useState(0);
    const [message, setMessage] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [resultUrl, setResultUrl] = useState<string | null>(null);
    const [resultBytes, setResultBytes] = useState<Uint8Array | null>(null);
    const [resultName, setResultName] = useState("video.gif");

    const busy = phase === "processing" || phase === "loading" || phase === "queued";

    const replaceVideoUrl = (next: string | null) => {
        if (videoUrlRef.current) URL.revokeObjectURL(videoUrlRef.current);
        videoUrlRef.current = next;
        setVideoUrl(next);
    };

    const replaceResultUrl = (next: string | null) => {
        if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
        resultUrlRef.current = next;
        setResultUrl(next);
    };

    useEffect(() => {
        return () => {
            if (videoUrlRef.current) URL.revokeObjectURL(videoUrlRef.current);
            if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
        };
    }, []);

    const handleFile = (file: File) => {
        cancelRef.current = true;
        replaceVideoUrl(null);
        replaceResultUrl(null);
        setResultBytes(null);
        setFileName("");
        setDuration(0);
        setSourceSize({ width: 0, height: 0 });
        setPhase("idle");
        setProgress(0);
        setMessage("");
        const problem = validateVideoFile(file);
        setError(problem);
        if (problem) return;
        setFileName(file.name);
        setResultName(gifFileName(file.name));
        replaceVideoUrl(URL.createObjectURL(file));
    };

    const invalidateResult = () => {
        setResultBytes(null);
        replaceResultUrl(null);
        if (phase === "completed") {
            setPhase("idle");
            setProgress(0);
            setMessage("");
        }
    };

    const handleMetadata = () => {
        const video = videoRef.current;
        if (!video) return;
        if (!Number.isFinite(video.duration) || video.duration <= 0) {
            setError("This file has no playable video duration.");
            return;
        }
        setDuration(video.duration);
        setSourceSize({ width: video.videoWidth, height: video.videoHeight });
        setStart("0");
        setEnd(Math.min(video.duration, 5).toFixed(2));
        setWidth(String(Math.min(480, Math.max(GIF_MIN_WIDTH, Math.round(video.videoWidth / 2) || 480))));
        setError(null);
    };

    const estimated = useMemo(() => {
        try {
            const options = normalizeVideoToGifOptions({
                start: Number(start),
                end: Number(end),
                fps: Number(fps),
                width: Number(width),
                duration,
            });
            const size = outputSizeFor(sourceSize.width, sourceSize.height, options.width, options.frameCount);
            return { options, size };
        } catch {
            return null;
        }
    }, [start, end, fps, width, duration, sourceSize]);

    const convert = async () => {
        const video = videoRef.current;
        if (!video || !videoUrl) {
            setError("Choose a video first.");
            return;
        }
        setError(null);
        setResultBytes(null);
        replaceResultUrl(null);

        let options;
        let size;
        try {
            options = normalizeVideoToGifOptions({
                start: Number(start),
                end: Number(end),
                fps: Number(fps),
                width: Number(width),
                duration,
            });
            size = outputSizeFor(sourceSize.width, sourceSize.height, options.width, options.frameCount);
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : "Check the clip settings.");
            return;
        }

        const canvas = document.createElement("canvas");
        canvas.width = size.width;
        canvas.height = size.height;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context) {
            setError("Canvas is not available in this browser.");
            return;
        }

        cancelRef.current = false;
        video.pause();
        setPhase("processing");
        setProgress(0);
        setMessage("Capturing frames");

        try {
            const timestamps = frameTimestamps(options.start, options.end, options.frameCount);
            const frames: Uint8ClampedArray[] = [];
            for (let index = 0; index < timestamps.length; index += 1) {
                if (cancelRef.current) {
                    setPhase("cancelled");
                    setMessage("Conversion cancelled.");
                    return;
                }
                await seekVideo(video, timestamps[index]);
                context.fillStyle = "#ffffff";
                context.fillRect(0, 0, canvas.width, canvas.height);
                context.drawImage(video, 0, 0, canvas.width, canvas.height);
                frames.push(context.getImageData(0, 0, canvas.width, canvas.height).data);
                setProgress(((index + 1) / (timestamps.length + 1)) * 0.9);
                setMessage(`Captured frame ${index + 1} of ${timestamps.length}`);
                await nextTask();
            }
            if (cancelRef.current) {
                setPhase("cancelled");
                setMessage("Conversion cancelled.");
                return;
            }
            setMessage("Encoding GIF");
            setProgress(0.95);
            await nextTask();
            const encoded = framesToGif(frames, size.width, size.height, options.delaysCs, {
                loop: loop ? 0 : -1,
            });
            const blob = new Blob([encoded.bytes.slice().buffer], { type: "image/gif" });
            replaceResultUrl(URL.createObjectURL(blob));
            setResultBytes(encoded.bytes);
            setProgress(1);
            setPhase("completed");
            setMessage(
                `${encoded.frameCount} frames, ${encoded.paletteSize} colours, ${formatBytes(encoded.bytes.length)}.`,
            );
        } catch (caught) {
            setPhase("failed");
            setError(caught instanceof Error ? caught.message : "Could not convert this video.");
            setMessage("");
        }
    };

    const reset = () => {
        cancelRef.current = true;
        replaceVideoUrl(null);
        replaceResultUrl(null);
        setResultBytes(null);
        setFileName("");
        setDuration(0);
        setSourceSize({ width: 0, height: 0 });
        setStart("0");
        setEnd("5");
        setFps("12");
        setWidth("480");
        setLoop(true);
        setPhase("idle");
        setProgress(0);
        setMessage("");
        setError(null);
        setDropKey((key) => key + 1);
    };

    return (
        <ToolFrame
            name="Video To GIF"
            description="Turn a clip from a video into an animated GIF. The video never leaves this tab."
        >
            <div className="space-y-5">
                <FileDropZone
                    key={dropKey}
                    accept="video/*,.mp4,.webm,.mov,.m4v,.ogv"
                    warnBytes={VIDEO_SIZE_WARN_BYTES}
                    label="Drop a video here"
                    description="MP4, WebM, MOV or OGV. Choose the clip range below."
                    chooseLabel="Choose video"
                    icon={<Film className="size-8 text-muted-foreground" />}
                    onFile={handleFile}
                />

                {videoUrl ? (
                    <video
                        ref={videoRef}
                        src={videoUrl}
                        controls
                        muted
                        playsInline
                        preload="metadata"
                        onLoadedMetadata={handleMetadata}
                        className="max-h-64 w-full rounded-lg border bg-black"
                    />
                ) : (
                    <p className="text-sm text-muted-foreground">
                        Pick a video to preview it, choose a range and convert it to a GIF.
                    </p>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="gif-start">Start (seconds)</Label>
                        <Input
                            id="gif-start"
                            type="number"
                            min={0}
                            step={0.1}
                            value={start}
                            disabled={!videoUrl || busy}
                            onChange={(event) => { setStart(event.target.value); invalidateResult(); }}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="gif-end">End (seconds)</Label>
                        <Input
                            id="gif-end"
                            type="number"
                            min={0}
                            step={0.1}
                            value={end}
                            disabled={!videoUrl || busy}
                            onChange={(event) => { setEnd(event.target.value); invalidateResult(); }}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="gif-fps">Frame rate (fps)</Label>
                        <Input
                            id="gif-fps"
                            type="number"
                            min={GIF_MIN_FPS}
                            max={GIF_MAX_FPS}
                            step={1}
                            value={fps}
                            disabled={!videoUrl || busy}
                            onChange={(event) => { setFps(event.target.value); invalidateResult(); }}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="gif-width">Width (pixels)</Label>
                        <Input
                            id="gif-width"
                            type="number"
                            min={GIF_MIN_WIDTH}
                            max={GIF_MAX_WIDTH}
                            step={16}
                            value={width}
                            disabled={!videoUrl || busy}
                            onChange={(event) => { setWidth(event.target.value); invalidateResult(); }}
                        />
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <Switch id="gif-loop" checked={loop} disabled={!videoUrl || busy} onCheckedChange={(checked) => { setLoop(checked); invalidateResult(); }} />
                    <Label htmlFor="gif-loop">Loop forever</Label>
                </div>

                <p className="text-xs text-muted-foreground">
                    {duration > 0
                        ? `Video length ${duration.toFixed(2)}s. Clips up to ${GIF_MAX_SECONDS}s.`
                        : "Clip length, frame rate and width all change the GIF."}
                    {estimated
                        ? ` Output: ${estimated.size.width} x ${estimated.size.height}, ${estimated.options.frameCount} frames.`
                        : ""}
                </p>

                <div className="flex flex-wrap gap-2">
                    <Button type="button" disabled={!videoUrl || busy} onClick={() => void convert()}>
                        <Film className="size-4" />
                        {busy ? "Converting" : "Convert to GIF"}
                    </Button>
                    {busy ? (
                        <Button type="button" variant="outline" onClick={() => (cancelRef.current = true)}>
                            Cancel
                        </Button>
                    ) : null}
                    <Button type="button" variant="outline" onClick={reset} disabled={busy}>
                        <RotateCcw className="size-4" />
                        Reset
                    </Button>
                </div>

                <OperationStatus
                    phase={phase}
                    progress={progress}
                    message={message}
                    error={error ?? undefined}
                    onCancel={busy ? () => (cancelRef.current = true) : undefined}
                />
                {error && phase !== "failed" ? (
                    <p className="text-sm text-destructive" role="alert">
                        {error}
                    </p>
                ) : null}

                {resultUrl && resultBytes ? (
                    <div className="space-y-3 rounded-lg border p-4">
                        <p className="text-sm font-semibold">Your GIF is ready</p>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={resultUrl}
                            alt="Preview of the generated GIF"
                            className="max-h-64 w-auto rounded border bg-white"
                        />
                        <div className="flex flex-wrap items-center gap-3">
                            <Button
                                type="button"
                                onClick={() => downloadBytes(resultBytes, resultName, "image/gif")}
                            >
                                <Download className="size-4" />
                                Download GIF
                            </Button>
                            <span className="text-xs text-muted-foreground">
                                {resultName} · {formatBytes(resultBytes.length)}
                                {fileName ? ` · from ${fileName}` : ""}
                            </span>
                        </div>
                    </div>
                ) : null}
            </div>
        </ToolFrame>
    );
}
