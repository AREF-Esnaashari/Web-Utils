"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
    clampRecordingDurationMs,
    describeRecordingError,
    formatBytes,
    pickSupportedMimeType,
    recordingFileName,
} from "@/lib/screen-recorder";

export function ScreenRecorderPage() {
    const [isRecording, setIsRecording] = useState(false);
    const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
    const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const recorderRef = useRef<MediaRecorder | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const clearAutoStop = useCallback(() => {
        if (timeoutRef.current !== null) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }
    }, []);

    const stopRecording = useCallback(() => {
        clearAutoStop();
        const recorder = recorderRef.current;
        if (recorder && recorder.state !== "inactive") {
            recorder.stop();
        }
    }, [clearAutoStop]);

    // Stop tracks (and the auto-stop timer) if the tool unmounts mid-recording.
    useEffect(() => {
        return () => {
            clearAutoStop();
            streamRef.current?.getTracks().forEach((track) => track.stop());
            streamRef.current = null;
            recorderRef.current = null;
        };
    }, [clearAutoStop]);

    const handleStart = useCallback(async () => {
        if (recorderRef.current) return;
        setError(null);

        if (
            typeof MediaRecorder === "undefined" ||
            !navigator.mediaDevices?.getDisplayMedia
        ) {
            const failure = describeRecordingError({ name: "NotSupportedError" });
            setError(failure.description);
            toast(failure.title, { description: failure.description });
            return;
        }

        let stream: MediaStream | null = null;
        try {
            // audio: true lets the browser offer "Share tab audio" / system audio; the user can still decline it.
            stream = await navigator.mediaDevices.getDisplayMedia({
                video: { cursor: "always" },
                audio: true,
            } as unknown as DisplayMediaStreamOptions);
            streamRef.current = stream;

            const mimeType = pickSupportedMimeType((candidate) => MediaRecorder.isTypeSupported(candidate));
            const recorder = new MediaRecorder(stream, { mimeType });
            recorderRef.current = recorder;

            const chunks: Blob[] = [];
            recorder.ondataavailable = (event) => {
                if (event.data.size > 0) chunks.push(event.data);
            };

            recorder.onstop = () => {
                clearAutoStop();
                streamRef.current?.getTracks().forEach((track) => track.stop());
                streamRef.current = null;
                recorderRef.current = null;

                const blob = new Blob(chunks, { type: mimeType });
                setRecordedBlob(blob);
                setDownloadUrl(URL.createObjectURL(blob));
                setIsRecording(false);
                toast("Recording stopped", {
                    description: `Your screen recording (${formatBytes(blob.size)}) is ready.`,
                });
            };

            // "Stop sharing" in the browser ends the video track; with a shared audio
            // track still live the recorder would otherwise run on until the time limit.
            stream.getVideoTracks()[0]?.addEventListener("ended", () => {
                if (recorder.state !== "inactive") recorder.stop();
            });

            recorder.start();
            setIsRecording(true);
            timeoutRef.current = setTimeout(() => {
                if (recorder.state !== "inactive") recorder.stop();
            }, clampRecordingDurationMs());
        } catch (err) {
            stream?.getTracks().forEach((track) => track.stop());
            if (streamRef.current === stream) streamRef.current = null;
            recorderRef.current = null;
            clearAutoStop();
            setIsRecording(false);
            const failure = describeRecordingError(err);
            setError(failure.description);
            toast(failure.title, { description: failure.description });
        }
    }, [clearAutoStop]);

    const handleDownload = useCallback(() => {
        if (recordedBlob) {
            const url = URL.createObjectURL(recordedBlob);
            const anchor = document.createElement("a");
            anchor.href = url;
            anchor.download = recordingFileName(recordedBlob.type);
            document.body.appendChild(anchor);
            anchor.click();
            document.body.removeChild(anchor);
            URL.revokeObjectURL(url);
            toast("Downloaded", {
                description: "Screen recording saved to your device.",
            });
        }
    }, [recordedBlob]);

    const handleReset = useCallback(() => {
        if (downloadUrl) URL.revokeObjectURL(downloadUrl);
        setDownloadUrl(null);
        setRecordedBlob(null);
        setError(null);
    }, [downloadUrl]);

    if (isRecording) {
        return (
            <div className="min-h-[400px] flex items-center justify-center p-8">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mb-4">
                        <svg className="size-6 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                            <rect x="3" y="3" width="7" height="7" />
                            <rect x="14" y="3" width="7" height="7" />
                            <rect x="14" y="14" width="7" height="7" />
                            <rect x="3" y="14" width="7" height="7" />
                        </svg>
                    </div>
                    <h2 className="text-xl font-medium">Recording…</h2>
                    <p className="text-muted-foreground" aria-live="polite">
                        Recording your screen. It stops automatically after 60 seconds, or press Stop recording.
                    </p>
                    <Button onClick={stopRecording} className="mt-4">
                        Stop recording
                    </Button>
                </div>
            </div>
        );
    }

    if (recordedBlob) {
        return (
            <div className="min-h-[400px] flex flex-col items-center justify-center p-8">
                <div className="flex flex-col items-center gap-4">
                    <video
                        src={downloadUrl ?? undefined}
                        controls
                        className="rounded-lg bg-muted p-4"
                        autoPlay
                        muted
                    />
                    <p className="text-sm text-muted-foreground" aria-live="polite">
                        {formatBytes(recordedBlob.size)} · {recordingFileName(recordedBlob.type)}
                    </p>
                    <div className="flex gap-3">
                        <Button onClick={handleDownload} className="flex-1">
                            <svg className="size-4 -mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                                <polyline points="17 8 12 3 7 8" />
                                <line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                            Download
                        </Button>
                    </div>
                    <Button onClick={handleReset} className="mt-3">
                        Reset
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[400px] p-8">
            <h1 className="text-2xl font-bold mb-6">Screen Recorder</h1>
            <p className="text-muted-foreground mb-8">
                Capture your screen in the browser. Choose a screen, window or tab in the browser picker — any audio the
                browser shares with the capture is included. The recording is previewed here and can be downloaded as a
                WebM file; nothing is uploaded.
            </p>
            <Button onClick={handleStart} className="w-full">
                Start Recording
            </Button>
            {error && (
                <p className="mt-4 text-sm text-destructive" role="alert">
                    {error}
                </p>
            )}
        </div>
    );
}
