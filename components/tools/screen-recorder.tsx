"use client";

import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function ScreenRecorderPage() {
    const [isRecording, setIsRecording] = useState(false);
    const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
    const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleStart = useCallback(async () => {
        setError(null);
        setIsRecording(true);

        try {
            const displayMediaOptions = {
                video: {
                    cursor: "always",
                },
            } as unknown as DisplayMediaStreamOptions;

            const stream = await navigator.mediaDevices.getDisplayMedia(displayMediaOptions);
            const videoElement = document.createElement("video");
            videoElement.srcObject = stream;
            await videoElement.play();

            const AudioCtor = window.AudioContext || (window.webkitAudioContext as typeof window.AudioContext);
            const audioContext = new AudioCtor();
            const tracks = stream.getAudioTracks();
            if (tracks.length > 0) {
                audioContext.createMediaStreamSource(stream).connect(audioContext.destination);
            }

            const mimeTypes = [
                "video/webm;codecs=vp9,opus",
                "video/webm;codecs=vp8,opus",
                "video/webm",
            ];
            let mimeType = mimeTypes[0];
            for (const mt of mimeTypes) {
                if (MediaRecorder.isTypeSupported(mt)) {
                    mimeType = mt;
                    break;
                }
            }

            const recorder = new MediaRecorder(stream, { mimeType });

            const chunks: Blob[] = [];
            recorder.ondataavailable = (e) => {
                if (e.data.size > 0) chunks.push(e.data);
            };

            recorder.onstop = () => {
                const blob = new Blob(chunks, { type: mimeType });
                setRecordedBlob(blob);
                const url = URL.createObjectURL(blob);
                setDownloadUrl(url);
                setIsRecording(false);
                toast("Recording stopped", {
                    description: "Your screen recording is ready.",
                });
            };

            recorder.start();

            // Stop after 60 seconds max
            const timeoutId = setTimeout(() => {
                recorder.stop();
                clearTimeout(timeoutId);
            }, 60000);

            return () => {
                clearTimeout(timeoutId);
                recorder.stop();
                recorder.requestData();
                stream.getTracks().forEach((track) => track.stop());
            };
        } catch (err) {
            const errorErr = err as Error;
            setIsRecording(false);
            const message = errorErr.message || "Unknown error";
            setError(message);

            if (errorErr.name === "NotAllowedError" || errorErr.name === "PermissionDeniedError") {
                toast("Permission denied", {
                    description: "Could not access screen or microphone. Please allow permissions and try again.",
                });
            } else if (errorErr.name === "NotSupportedError") {
                toast("Unsupported", {
                    description: "Your browser doesn't support screen recording with the selected codec.",
                });
            } else {
                toast("Recording failed", {
                    description: message,
                });
            }
        }
    }, []);

    const handleDownload = useCallback(() => {
        if (recordedBlob) {
            const url = URL.createObjectURL(recordedBlob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "screen-recording.webm";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            toast("Downloaded", {
                description: "Screen recording saved to your device.",
            });
        }
    }, [recordedBlob]);

    if (isRecording && !recordedBlob) {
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
                    <h3 className="text-xl font-medium">Screen Recorder</h3>
                    <p className="text-muted-foreground">
                        Click &quot;Start Recording&quot; to capture your screen. Audio from your microphone will be included if available.
                    </p>
                    <Button onClick={handleStart} disabled={error !== null} className="mt-4">
                        {error ? "Error: " + error : "Start Recording"}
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
                        src={downloadUrl as unknown as string}
                        controls
                        className="rounded-lg bg-muted p-4"
                        autoPlay
                        muted
                    />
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
                    <Button
                        onClick={() => {
                            setRecordedBlob(null);
                            setDownloadUrl(null);
                            setError(null);
                        }}
                        className="mt-3"
                    >
                        Reset
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[400px] p-8">
            <h2 className="text-2xl font-bold mb-6">Screen Recorder</h2>
            <p className="text-muted-foreground mb-8">
                Capture your screen and audio. The recording will include system audio and microphone input if available.
            </p>
            <Button onClick={handleStart} className="w-full">
                {isRecording ? "Recording..." : "Start Recording"}
            </Button>
            {error && <p className="mt-4 text-sm text-destructive">{error}</p>}
        </div>
    );
}