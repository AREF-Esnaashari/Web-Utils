"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
    OUTPUT_FORMATS,
    encodeWav,
    estimateVideoBitrate,
    outputFileName,
    pickRecordingMimeType,
    progressFraction,
    scaleToMaxDimension,
    validateMediaInput,
    type OutputFormatId,
    type Quality,
} from "@/lib/video-converter";

export interface ConversionSettings {
    formatId: OutputFormatId;
    maxDimension: number | null;
    fps: number;
    quality: Quality;
    keepAudio: boolean;
}

export type ConversionPhase = "idle" | "running" | "done" | "error" | "cancelled";

export interface ConversionResult {
    blob: Blob;
    fileName: string;
    url: string;
}

export interface ConversionState {
    phase: ConversionPhase;
    progress: number | null;
    message: string;
    error: string | null;
    result: ConversionResult | null;
}

const INITIAL_STATE: ConversionState = {
    phase: "idle",
    progress: null,
    message: "",
    error: null,
    result: null,
};

function abortError(): DOMException {
    return new DOMException("Conversion cancelled.", "AbortError");
}

function throwIfAborted(signal: AbortSignal): void {
    if (signal.aborted) throw abortError();
}

async function loadVideo(url: string, signal: AbortSignal): Promise<HTMLVideoElement> {
    const video = document.createElement("video");
    video.preload = "auto";
    video.playsInline = true;
    video.src = url;

    await new Promise<void>((resolve, reject) => {
        const cleanup = () => {
            video.removeEventListener("loadedmetadata", onLoaded);
            video.removeEventListener("error", onError);
            signal.removeEventListener("abort", onAbort);
        };
        const onLoaded = () => {
            cleanup();
            resolve();
        };
        const onError = () => {
            cleanup();
            reject(new Error("This browser cannot open that media file. Try MP4 (H.264), WebM or WAV."));
        };
        const onAbort = () => {
            cleanup();
            reject(abortError());
        };
        video.addEventListener("loadedmetadata", onLoaded);
        video.addEventListener("error", onError);
        signal.addEventListener("abort", onAbort, { once: true });
    });

    return video;
}

async function convertToWav(file: File, signal: AbortSignal): Promise<Blob> {
    const bytes = await file.arrayBuffer();
    throwIfAborted(signal);

    const AudioConstructor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioConstructor) {
        throw new Error("This browser cannot decode audio. Try a Chromium, Firefox or Safari browser.");
    }

    const context = new AudioConstructor();
    try {
        let buffer: AudioBuffer;
        try {
            buffer = await context.decodeAudioData(bytes.slice(0));
        } catch {
            throw new Error("Could not decode this file's audio. Try a different file or a video format.");
        }
        throwIfAborted(signal);
        const channels = Array.from({ length: buffer.numberOfChannels }, (_, index) =>
            buffer.getChannelData(index),
        );
        const wav = encodeWav(channels, buffer.sampleRate);
        return new Blob([wav.buffer as ArrayBuffer], { type: "audio/wav" });
    } finally {
        void context.close();
    }
}

interface VideoConversionOptions {
    inputUrl: string;
    settings: ConversionSettings;
    signal: AbortSignal;
    onProgress: (fraction: number) => void;
    onMessage: (message: string) => void;
}

async function convertVideo(options: VideoConversionOptions): Promise<Blob> {
    const { inputUrl, settings, signal, onProgress, onMessage } = options;
    const format = OUTPUT_FORMATS.find((item) => item.id === settings.formatId);
    if (!format || format.kind !== "video") throw new Error("Choose a video output format.");
    if (typeof MediaRecorder === "undefined") {
        throw new Error("This browser cannot record video. Choose WAV audio output instead.");
    }
    const mimeType = pickRecordingMimeType(format.mimeCandidates, (mime) =>
        MediaRecorder.isTypeSupported(mime),
    );
    if (!mimeType) {
        throw new Error(`${format.label} is not supported by this browser. Choose another format.`);
    }

    const video = await loadVideo(inputUrl, signal);
    try {
        throwIfAborted(signal);
        if (!video.videoWidth || !video.videoHeight) {
            throw new Error("This file has no video track. Choose WAV audio output instead.");
        }
        if (!Number.isFinite(video.duration) || video.duration <= 0) {
            throw new Error("This video has no usable duration. Try a different file.");
        }

        const { width, height } = scaleToMaxDimension(
            video.videoWidth,
            video.videoHeight,
            settings.maxDimension,
        );
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext("2d", { alpha: false });
        if (!context) throw new Error("Canvas drawing is not available in this browser.");
        if (typeof canvas.captureStream !== "function") {
            throw new Error("This browser cannot capture canvas frames. Choose WAV audio output instead.");
        }

        onMessage("Recording in real time. Keep this tab visible.");
        const canvasStream = canvas.captureStream(settings.fps);
        const tracks: MediaStreamTrack[] = [...canvasStream.getVideoTracks()];
        let audioContext: AudioContext | null = null;
        let audioSource: MediaElementAudioSourceNode | null = null;
        if (settings.keepAudio) {
            try {
                audioContext = new AudioContext();
                if (audioContext.state === "suspended") await audioContext.resume();
                const destination = audioContext.createMediaStreamDestination();
                audioSource = audioContext.createMediaElementSource(video);
                audioSource.connect(destination);
                tracks.push(...destination.stream.getAudioTracks());
            } catch {
                void audioContext?.close();
                audioContext = null;
                audioSource = null;
            }
        }
        if (!tracks.some((track) => track.kind === "audio")) video.muted = true;

        const stream = new MediaStream(tracks);
        const recorder = new MediaRecorder(stream, {
            mimeType,
            videoBitsPerSecond: estimateVideoBitrate(width, height, settings.fps, settings.quality),
        });
        const chunks: BlobPart[] = [];
        recorder.ondataavailable = (event) => {
            if (event.data.size) chunks.push(event.data);
        };
        const stopped = new Promise<Blob>((resolve) => {
            recorder.onstop = () => resolve(new Blob(chunks, { type: mimeType }));
        });

        const cleanup = () => {
            video.pause();
            for (const track of stream.getTracks()) track.stop();
            if (audioSource) audioSource.disconnect();
            void audioContext?.close();
        };

        try {
            recorder.start(250);
            await video.play();
            await new Promise<void>((resolve) => {
                let frame = 0;
                const onAbort = () => {
                    cancelAnimationFrame(frame);
                    resolve();
                };
                const tick = () => {
                    if (signal.aborted) {
                        resolve();
                        return;
                    }
                    context.drawImage(video, 0, 0, width, height);
                    onProgress(progressFraction(video.currentTime, video.duration));
                    if (video.ended || video.currentTime >= video.duration - 0.01) {
                        resolve();
                        return;
                    }
                    frame = requestAnimationFrame(tick);
                };
                signal.addEventListener("abort", onAbort, { once: true });
                frame = requestAnimationFrame(tick);
            });
            if (recorder.state !== "inactive") recorder.stop();
            const blob = await stopped;
            if (signal.aborted) throw abortError();
            if (!blob.size) {
                throw new Error("The browser produced an empty recording. Try a shorter file or another format.");
            }
            onProgress(1);
            return blob;
        } finally {
            cleanup();
        }
    } finally {
        video.removeAttribute("src");
        video.load();
    }
}

export function useVideoConversion() {
    const [state, setState] = useState<ConversionState>(INITIAL_STATE);
    const runRef = useRef(0);
    const abortRef = useRef<AbortController | null>(null);
    const resultUrlRef = useRef<string | null>(null);

    const revokeResult = useCallback(() => {
        if (resultUrlRef.current) {
            URL.revokeObjectURL(resultUrlRef.current);
            resultUrlRef.current = null;
        }
    }, []);

    useEffect(() => {
        return () => {
            abortRef.current?.abort();
            revokeResult();
        };
    }, [revokeResult]);

    const cancel = useCallback(() => {
        abortRef.current?.abort();
    }, []);

    const reset = useCallback(() => {
        runRef.current += 1;
        abortRef.current?.abort();
        abortRef.current = null;
        revokeResult();
        setState(INITIAL_STATE);
    }, [revokeResult]);

    const convert = useCallback(
        async (file: File, settings: ConversionSettings) => {
            const validation = validateMediaInput(file);
            if (validation) {
                setState({ ...INITIAL_STATE, phase: "error", error: validation });
                return;
            }
            const runId = runRef.current + 1;
            runRef.current = runId;
            abortRef.current?.abort();
            const controller = new AbortController();
            abortRef.current = controller;
            revokeResult();
            setState({
                phase: "running",
                progress: settings.formatId === "wav" ? null : 0,
                message: settings.formatId === "wav" ? "Decoding audio..." : "Preparing the video...",
                error: null,
                result: null,
            });

            const isCurrent = () => runRef.current === runId;
            const inputUrl = URL.createObjectURL(file);
            try {
                let blob: Blob;
                if (settings.formatId === "wav") {
                    blob = await convertToWav(file, controller.signal);
                } else {
                    blob = await convertVideo({
                        inputUrl,
                        settings,
                        signal: controller.signal,
                        onProgress: (fraction) => {
                            if (isCurrent()) {
                                setState((current) => ({ ...current, progress: fraction }));
                            }
                        },
                        onMessage: (message) => {
                            if (isCurrent()) {
                                setState((current) => ({ ...current, message }));
                            }
                        },
                    });
                }
                if (!isCurrent() || controller.signal.aborted) return;
                const format = OUTPUT_FORMATS.find((item) => item.id === settings.formatId);
                const url = URL.createObjectURL(blob);
                resultUrlRef.current = url;
                setState({
                    phase: "done",
                    progress: 1,
                    message: "",
                    error: null,
                    result: {
                        blob,
                        fileName: outputFileName(file.name, format?.extension ?? "bin"),
                        url,
                    },
                });
            } catch (caught) {
                if (!isCurrent()) return;
                if (controller.signal.aborted) {
                    setState((current) => ({
                        ...current,
                        phase: "cancelled",
                        progress: null,
                        message: "",
                    }));
                } else {
                    setState((current) => ({
                        ...current,
                        phase: "error",
                        progress: null,
                        message: "",
                        error: caught instanceof Error ? caught.message : "Conversion failed.",
                    }));
                }
            } finally {
                URL.revokeObjectURL(inputUrl);
                if (abortRef.current === controller) abortRef.current = null;
            }
        },
        [revokeResult],
    );

    return { ...state, convert, cancel, reset };
}
