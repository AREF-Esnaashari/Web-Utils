"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
    Camera,
    CameraOff,
    Check,
    Copy,
    Download,
    Mic,
    MicOff,
    Play,
    RefreshCw,
    RotateCcw,
    ShieldCheck,
    Square,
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
    VIDEO_RESOLUTION_PRESETS,
    analyzeAudioSamples,
    buildAudioTrackConstraints,
    buildMediaFilename,
    buildVideoTrackConstraints,
    describeMediaError,
    extensionForMediaMime,
    formatDurationMs,
    normalizeMediaDevices,
    pickSupportedMime,
    type AudioMeterStats,
    type NormalizedDeviceInventory,
    type VideoResolutionPresetId,
} from "@/lib/media-devices";
import {
    formatMicCameraReport,
    summarizeAudioTrack,
    summarizeVideoTrack,
    type AudioTrackSummary,
    type VideoTrackSummary,
} from "@/lib/mic-camera-test";
import { downloadBytes } from "@/lib/download";

const EMPTY_INVENTORY: NormalizedDeviceInventory = {
    cameras: [],
    microphones: [],
    speakers: [],
    labelsUnlocked: false,
};

const MAX_TEST_CLIP_MS = 10_000;

export function MicCameraTestPage() {
    const [inventory, setInventory] = useState<NormalizedDeviceInventory>(EMPTY_INVENTORY);
    const [selectedCameraId, setSelectedCameraId] = useState<string>("default");
    const [selectedMicId, setSelectedMicId] = useState<string>("default");
    const [resolutionPreset, setResolutionPreset] = useState<VideoResolutionPresetId>("720p");
    const [mirrored, setMirrored] = useState(true);
    const [echoCancellation, setEchoCancellation] = useState(true);
    const [noiseSuppression, setNoiseSuppression] = useState(true);
    const [autoGainControl, setAutoGainControl] = useState(true);

    const [cameraActive, setCameraActive] = useState(false);
    const [micActive, setMicActive] = useState(false);
    const [videoSummary, setVideoSummary] = useState<VideoTrackSummary | null>(null);
    const [audioSummary, setAudioSummary] = useState<AudioTrackSummary | null>(null);
    const [meter, setMeter] = useState<AudioMeterStats | null>(null);
    const [peakHoldDb, setPeakHoldDb] = useState<number | null>(null);

    const [snapshotUrl, setSnapshotUrl] = useState<string | null>(null);
    const [isRecordingClip, setIsRecordingClip] = useState(false);
    const [clipElapsedMs, setClipElapsedMs] = useState(0);
    const [clipUrl, setClipUrl] = useState<string | null>(null);

    const [cameraError, setCameraError] = useState<string | null>(null);
    const [micError, setMicError] = useState<string | null>(null);
    const [actionError, setActionError] = useState<string | null>(null);
    const [copiedReport, setCopiedReport] = useState(false);

    const videoRef = useRef<HTMLVideoElement | null>(null);
    const videoStreamRef = useRef<MediaStream | null>(null);
    const audioStreamRef = useRef<MediaStream | null>(null);
    const audioContextRef = useRef<AudioContext | null>(null);
    const meterRafRef = useRef<number | null>(null);
    const recorderRef = useRef<MediaRecorder | null>(null);
    const clipTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const clipTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const snapshotUrlRef = useRef<string | null>(null);
    const clipUrlRef = useRef<string | null>(null);
    const cameraRequestIdRef = useRef(0);
    const micRequestIdRef = useRef(0);

    const refreshDevices = useCallback(async () => {
        if (typeof navigator === "undefined" || !navigator.mediaDevices?.enumerateDevices) return;
        try {
            const list = await navigator.mediaDevices.enumerateDevices();
            const normalized = normalizeMediaDevices(list);
            setInventory(normalized);
        } catch {
            // Browser may deny enumeration before first interaction; ignore silently.
        }
    }, []);

    const stopClipRecorder = useCallback(() => {
        if (clipTimerRef.current !== null) {
            clearInterval(clipTimerRef.current);
            clipTimerRef.current = null;
        }
        if (clipTimeoutRef.current !== null) {
            clearTimeout(clipTimeoutRef.current);
            clipTimeoutRef.current = null;
        }
        const rec = recorderRef.current;
        if (rec && rec.state !== "inactive") {
            rec.stop();
        }
    }, []);

    const stopCamera = useCallback(() => {
        cameraRequestIdRef.current += 1;
        videoStreamRef.current?.getTracks().forEach((track) => track.stop());
        videoStreamRef.current = null;
        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }
        setCameraActive(false);
        setVideoSummary(null);
    }, []);

    const stopMic = useCallback(() => {
        micRequestIdRef.current += 1;
        stopClipRecorder();
        if (meterRafRef.current !== null) {
            cancelAnimationFrame(meterRafRef.current);
            meterRafRef.current = null;
        }
        if (audioContextRef.current) {
            void audioContextRef.current.close();
            audioContextRef.current = null;
        }
        audioStreamRef.current?.getTracks().forEach((track) => track.stop());
        audioStreamRef.current = null;
        setMicActive(false);
        setAudioSummary(null);
        setMeter(null);
    }, [stopClipRecorder]);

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
            stopCamera();
            stopMic();
            if (snapshotUrlRef.current) URL.revokeObjectURL(snapshotUrlRef.current);
            if (clipUrlRef.current) URL.revokeObjectURL(clipUrlRef.current);
        };
    }, [stopCamera, stopMic]);

    const startCamera = useCallback(
        async (overrideDeviceId?: string, overridePreset?: VideoResolutionPresetId) => {
            setCameraError(null);
            if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
                const failure = describeMediaError({ name: "NotSupportedError" }, "camera");
                setCameraError(failure.description);
                return;
            }
            stopCamera();
            const requestId = cameraRequestIdRef.current + 1;
            cameraRequestIdRef.current = requestId;
            const devId = overrideDeviceId ?? selectedCameraId;
            const preset = overridePreset ?? resolutionPreset;
            let stream: MediaStream | null = null;
            try {
                stream = await navigator.mediaDevices.getUserMedia({
                    video: buildVideoTrackConstraints({
                        deviceId: devId === "default" ? undefined : devId,
                        preset,
                    }),
                    audio: false,
                });
                if (cameraRequestIdRef.current !== requestId) {
                    stream.getTracks().forEach((track) => track.stop());
                    return;
                }
                videoStreamRef.current = stream;
                const track = stream.getVideoTracks()[0];
                if (!track) {
                    throw new Error("No video track was returned by the camera.");
                }
                const settings = track.getSettings();
                setVideoSummary(summarizeVideoTrack(settings, track.label, track.readyState));
                setCameraActive(true);
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    await videoRef.current.play().catch(() => undefined);
                }
                if (cameraRequestIdRef.current !== requestId) return;
                if (settings.deviceId) {
                    setSelectedCameraId(settings.deviceId);
                }
                void refreshDevices();
            } catch (err) {
                stream?.getTracks().forEach((track) => track.stop());
                if (videoStreamRef.current === stream) videoStreamRef.current = null;
                if (cameraRequestIdRef.current === requestId) {
                    setCameraError(describeMediaError(err, "camera").description);
                }
            }
        },
        [refreshDevices, resolutionPreset, selectedCameraId, stopCamera],
    );

    const startMic = useCallback(
        async (overrideDeviceId?: string) => {
            setMicError(null);
            if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
                const failure = describeMediaError({ name: "NotSupportedError" }, "microphone");
                setMicError(failure.description);
                return;
            }
            stopMic();
            const requestId = micRequestIdRef.current + 1;
            micRequestIdRef.current = requestId;
            const devId = overrideDeviceId ?? selectedMicId;
            let stream: MediaStream | null = null;
            try {
                stream = await navigator.mediaDevices.getUserMedia({
                    video: false,
                    audio: buildAudioTrackConstraints({
                        deviceId: devId === "default" ? undefined : devId,
                        echoCancellation,
                        noiseSuppression,
                        autoGainControl,
                    }),
                });
                if (micRequestIdRef.current !== requestId) {
                    stream.getTracks().forEach((track) => track.stop());
                    return;
                }
                audioStreamRef.current = stream;
                const track = stream.getAudioTracks()[0];
                if (!track) {
                    throw new Error("No audio track was returned by the microphone.");
                }
                const settings = track.getSettings();
                setAudioSummary(summarizeAudioTrack(settings, track.label, track.readyState));
                setMicActive(true);
                setPeakHoldDb(null);
                if (settings.deviceId) {
                    setSelectedMicId(settings.deviceId);
                }

                if (typeof AudioContext !== "undefined") {
                    const ctx = new AudioContext();
                    audioContextRef.current = ctx;
                    const source = ctx.createMediaStreamSource(stream);
                    const analyser = ctx.createAnalyser();
                    analyser.fftSize = 1024;
                    source.connect(analyser);
                    const buffer = new Float32Array(analyser.fftSize);

                    const tick = () => {
                        if (!audioStreamRef.current || micRequestIdRef.current !== requestId) return;
                        analyser.getFloatTimeDomainData(buffer);
                        const stats = analyzeAudioSamples(buffer);
                        setMeter(stats);
                        setPeakHoldDb((prev) =>
                            prev === null ? stats.decibels : Math.max(prev, stats.decibels),
                        );
                        meterRafRef.current = requestAnimationFrame(tick);
                    };
                    meterRafRef.current = requestAnimationFrame(tick);
                }

                void refreshDevices();
            } catch (err) {
                stream?.getTracks().forEach((track) => track.stop());
                if (audioStreamRef.current === stream) audioStreamRef.current = null;
                if (micRequestIdRef.current === requestId) {
                    setMicError(describeMediaError(err, "microphone").description);
                }
            }
        },
        [
            autoGainControl,
            echoCancellation,
            noiseSuppression,
            refreshDevices,
            selectedMicId,
            stopMic,
        ],
    );

    const startBoth = async () => {
        setActionError(null);
        await Promise.all([startCamera(), startMic()]);
    };

    const stopAll = () => {
        stopCamera();
        stopMic();
    };

    const captureCheckSnapshot = () => {
        const video = videoRef.current;
        if (!video || !video.videoWidth || !video.videoHeight) return;
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        if (mirrored) {
            ctx.translate(canvas.width, 0);
            ctx.scale(-1, 1);
        }
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        canvas.toBlob((blob) => {
            if (!blob) return;
            if (snapshotUrlRef.current) URL.revokeObjectURL(snapshotUrlRef.current);
            const url = URL.createObjectURL(blob);
            snapshotUrlRef.current = url;
            setSnapshotUrl(url);
        }, "image/png");
    };

    const toggleMicTestClip = () => {
        if (isRecordingClip) {
            stopClipRecorder();
            return;
        }
        const stream = audioStreamRef.current;
        if (!stream || typeof MediaRecorder === "undefined") {
            setMicError("Start your microphone test first to record a playback check clip.");
            return;
        }
        const mimeType = pickSupportedMime(AUDIO_RECORDER_MIME_CANDIDATES, (candidate) =>
            MediaRecorder.isTypeSupported(candidate),
        );
        try {
            const recorder = mimeType
                ? new MediaRecorder(stream, { mimeType })
                : new MediaRecorder(stream);
            recorderRef.current = recorder;
            const chunks: Blob[] = [];
            const startedAt = Date.now();
            setClipElapsedMs(0);

            recorder.ondataavailable = (event) => {
                if (event.data.size > 0) chunks.push(event.data);
            };
            recorder.onstop = () => {
                if (clipTimerRef.current !== null) {
                    clearInterval(clipTimerRef.current);
                    clipTimerRef.current = null;
                }
                if (clipTimeoutRef.current !== null) {
                    clearTimeout(clipTimeoutRef.current);
                    clipTimeoutRef.current = null;
                }
                recorderRef.current = null;
                setIsRecordingClip(false);
                if (chunks.length > 0) {
                    const blob = new Blob(chunks, { type: mimeType || "audio/webm" });
                    if (clipUrlRef.current) URL.revokeObjectURL(clipUrlRef.current);
                    const url = URL.createObjectURL(blob);
                    clipUrlRef.current = url;
                    setClipUrl(url);
                }
            };

            recorder.start(200);
            setIsRecordingClip(true);
            clipTimerRef.current = setInterval(() => {
                setClipElapsedMs(Date.now() - startedAt);
            }, 200);
            clipTimeoutRef.current = setTimeout(() => {
                if (recorder.state !== "inactive") recorder.stop();
            }, MAX_TEST_CLIP_MS);
        } catch (err) {
            setMicError(describeMediaError(err, "microphone").description);
        }
    };

    const reportText = useMemo(
        () =>
            formatMicCameraReport({
                inventory,
                video: videoSummary,
                audio: audioSummary,
                meter,
                peakHoldDb,
            }),
        [inventory, videoSummary, audioSummary, meter, peakHoldDb],
    );

    const copyReport = async () => {
        try {
            await navigator.clipboard.writeText(reportText);
            setCopiedReport(true);
            window.setTimeout(() => setCopiedReport(false), 1600);
        } catch {
            setActionError("Clipboard access was blocked. Copy from the diagnostic summary instead.");
        }
    };

    const downloadReport = () => {
        const filename = buildMediaFilename("mic-camera-report", extensionForMediaMime("text/plain", "txt"), new Date());
        downloadBytes(new TextEncoder().encode(reportText + "\n"), filename, "text/plain;charset=utf-8");
    };

    const resetAll = () => {
        stopAll();
        setCameraError(null);
        setMicError(null);
        setActionError(null);
        setPeakHoldDb(null);
        if (snapshotUrlRef.current) {
            URL.revokeObjectURL(snapshotUrlRef.current);
            snapshotUrlRef.current = null;
        }
        setSnapshotUrl(null);
        if (clipUrlRef.current) {
            URL.revokeObjectURL(clipUrlRef.current);
            clipUrlRef.current = null;
        }
        setClipUrl(null);
    };

    return (
        <ToolFrame
            name="Mic Camera Test"
            description="Test every camera and microphone connected to your device, inspect real resolution, FPS, sample rate, and live audio levels, and verify mic playback locally in your browser."
            gridClassName="grid-cols-[minmax(0,1fr)_minmax(0,56rem)_minmax(0,1fr)]"
        >
            <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                        <Button
                            type="button"
                            onClick={() => void startCamera()}
                            variant={cameraActive ? "secondary" : "default"}
                        >
                            <Camera className="size-4" aria-hidden />
                            {cameraActive ? "Restart Camera" : "Test Camera"}
                        </Button>
                        <Button
                            type="button"
                            onClick={() => void startMic()}
                            variant={micActive ? "secondary" : "default"}
                        >
                            <Mic className="size-4" aria-hidden />
                            {micActive ? "Restart Mic" : "Test Microphone"}
                        </Button>
                        <Button type="button" variant="outline" onClick={() => void startBoth()}>
                            Test Both
                        </Button>
                        {(cameraActive || micActive) && (
                            <Button type="button" variant="destructive" onClick={stopAll}>
                                <Square className="size-4" aria-hidden />
                                Stop All
                            </Button>
                        )}
                    </div>

                    <div className="flex items-center gap-2">
                        <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            onClick={() => void refreshDevices()}
                        >
                            <RefreshCw className="size-3.5" aria-hidden />
                            Refresh Devices
                        </Button>
                        <Button type="button" size="sm" variant="ghost" onClick={resetAll}>
                            <RotateCcw className="size-3.5" aria-hidden />
                            Reset
                        </Button>
                    </div>
                </div>

                {(cameraError || micError || actionError) && (
                    <div
                        role="alert"
                        className="space-y-1 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                    >
                        {cameraError && <p>Camera: {cameraError}</p>}
                        {micError && <p>Microphone: {micError}</p>}
                        {actionError && <p>{actionError}</p>}
                    </div>
                )}

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <section className="min-w-0 space-y-4 rounded-xl border bg-muted/20 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h2 className="flex items-center gap-2 text-sm font-semibold">
                                <Camera className="size-4" aria-hidden />
                                Camera Test
                            </h2>
                            <Badge variant={cameraActive ? "default" : "outline"}>
                                {cameraActive ? "Live" : "Idle"}
                            </Badge>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div className="min-w-0 space-y-1.5">
                                <Label htmlFor="test-camera-select">
                                    Camera ({inventory.cameras.length} detected)
                                </Label>
                                <Select
                                    value={selectedCameraId}
                                    onValueChange={(value) => {
                                        setSelectedCameraId(value);
                                        if (cameraActive) void startCamera(value, resolutionPreset);
                                    }}
                                >
                                    <SelectTrigger id="test-camera-select" className="w-full">
                                        <SelectValue placeholder="Default camera" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="default">Default Camera</SelectItem>
                                        {inventory.cameras.map((cam) => (
                                            <SelectItem
                                                key={cam.deviceId || `cam-${cam.index}`}
                                                value={cam.deviceId || `cam-${cam.index}`}
                                            >
                                                {cam.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="min-w-0 space-y-1.5">
                                <Label htmlFor="test-camera-res">Target Resolution</Label>
                                <Select
                                    value={resolutionPreset}
                                    onValueChange={(value) => {
                                        const next = value as VideoResolutionPresetId;
                                        setResolutionPreset(next);
                                        if (cameraActive) void startCamera(selectedCameraId, next);
                                    }}
                                >
                                    <SelectTrigger id="test-camera-res" className="w-full">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {VIDEO_RESOLUTION_PRESETS.map((preset) => (
                                            <SelectItem key={preset.id} value={preset.id}>
                                                {preset.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-black/90">
                            <video
                                ref={videoRef}
                                autoPlay
                                muted
                                playsInline
                                className={`h-full w-full object-contain ${mirrored ? "-scale-x-100" : ""} ${
                                    cameraActive ? "block" : "hidden"
                                }`}
                            />
                            {!cameraActive && (
                                <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-xs text-muted-foreground">
                                    <CameraOff className="size-8 opacity-60" aria-hidden />
                                    <span>
                                        Click <strong>Test Camera</strong> to preview your webcam and inspect its real resolution and frame rate.
                                    </span>
                                </div>
                            )}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-2">
                                <Switch
                                    id="test-camera-mirror"
                                    checked={mirrored}
                                    onCheckedChange={setMirrored}
                                />
                                <Label htmlFor="test-camera-mirror" className="cursor-pointer text-xs">
                                    Mirror preview
                                </Label>
                            </div>
                            <div className="flex gap-2">
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    disabled={!cameraActive}
                                    onClick={captureCheckSnapshot}
                                >
                                    Take Check Photo
                                </Button>
                                {cameraActive && (
                                    <Button type="button" size="sm" variant="ghost" onClick={stopCamera}>
                                        Stop Camera
                                    </Button>
                                )}
                            </div>
                        </div>

                        {videoSummary && (
                            <dl className="grid grid-cols-2 gap-2 rounded-lg border bg-card p-3 text-xs">
                                <div>
                                    <dt className="text-muted-foreground">Active Camera</dt>
                                    <dd className="truncate font-medium" title={videoSummary.label}>
                                        {videoSummary.label}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-muted-foreground">Resolution</dt>
                                    <dd className="font-mono font-medium">
                                        {videoSummary.resolution} ({videoSummary.aspectRatio})
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-muted-foreground">Frame Rate</dt>
                                    <dd className="font-mono font-medium">
                                        {videoSummary.frameRate ? `${videoSummary.frameRate} fps` : "Unknown"}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-muted-foreground">Track State</dt>
                                    <dd className="font-mono font-medium capitalize">
                                        {videoSummary.readyState}
                                    </dd>
                                </div>
                            </dl>
                        )}

                        {snapshotUrl && (
                            <div className="space-y-1.5 rounded-lg border bg-card p-3">
                                <p className="text-xs font-medium text-muted-foreground">Check Snapshot</p>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={snapshotUrl}
                                    alt="Camera test snapshot"
                                    className="max-h-40 w-auto rounded border"
                                />
                            </div>
                        )}
                    </section>

                    <section className="min-w-0 space-y-4 rounded-xl border bg-muted/20 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h2 className="flex items-center gap-2 text-sm font-semibold">
                                <Mic className="size-4" aria-hidden />
                                Microphone Test
                            </h2>
                            <Badge variant={micActive ? "default" : "outline"}>
                                {micActive ? "Listening" : "Idle"}
                            </Badge>
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="test-mic-select">
                                Microphone ({inventory.microphones.length} detected)
                            </Label>
                            <Select
                                value={selectedMicId}
                                onValueChange={(value) => {
                                    setSelectedMicId(value);
                                    if (micActive) void startMic(value);
                                }}
                            >
                                <SelectTrigger id="test-mic-select" className="w-full">
                                    <SelectValue placeholder="Default microphone" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="default">Default Microphone</SelectItem>
                                    {inventory.microphones.map((mic) => (
                                        <SelectItem
                                            key={mic.deviceId || `mic-${mic.index}`}
                                            value={mic.deviceId || `mic-${mic.index}`}
                                        >
                                            {mic.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid grid-cols-1 gap-2 rounded-lg border bg-card p-3 sm:grid-cols-3">
                            <div className="flex items-center gap-2">
                                <Switch
                                    id="test-mic-echo"
                                    checked={echoCancellation}
                                    onCheckedChange={(checked) => setEchoCancellation(checked)}
                                />
                                <Label htmlFor="test-mic-echo" className="cursor-pointer text-xs">
                                    Echo cancel
                                </Label>
                            </div>
                            <div className="flex items-center gap-2">
                                <Switch
                                    id="test-mic-noise"
                                    checked={noiseSuppression}
                                    onCheckedChange={(checked) => setNoiseSuppression(checked)}
                                />
                                <Label htmlFor="test-mic-noise" className="cursor-pointer text-xs">
                                    Noise suppress
                                </Label>
                            </div>
                            <div className="flex items-center gap-2">
                                <Switch
                                    id="test-mic-agc"
                                    checked={autoGainControl}
                                    onCheckedChange={(checked) => setAutoGainControl(checked)}
                                />
                                <Label htmlFor="test-mic-agc" className="cursor-pointer text-xs">
                                    Auto gain
                                </Label>
                            </div>
                        </div>

                        <div className="space-y-2 rounded-lg border bg-card p-4">
                            <div className="flex items-center justify-between text-xs">
                                <span className="flex items-center gap-1.5 font-medium">
                                    <Volume2 className="size-3.5" aria-hidden />
                                    Live Input Level
                                </span>
                                <span className="font-mono text-muted-foreground">
                                    {meter ? `${meter.decibels} dBFS (${meter.percent}%)` : "Not listening"}
                                </span>
                            </div>
                            <div
                                className="h-3 w-full overflow-hidden rounded-full bg-muted"
                                role="progressbar"
                                aria-label="Microphone input level"
                                aria-valuemin={0}
                                aria-valuemax={100}
                                aria-valuenow={meter?.percent ?? 0}
                            >
                                <div
                                    className={`h-full transition-all duration-75 ${
                                        meter?.clipping
                                            ? "bg-destructive"
                                            : meter?.active
                                              ? "bg-emerald-500"
                                              : "bg-primary/60"
                                    }`}
                                    style={{ width: `${meter?.percent ?? 0}%` }}
                                />
                            </div>
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                                <span>
                                    {!micActive ? (
                                        <span className="inline-flex items-center gap-1">
                                            <MicOff className="size-3" aria-hidden /> Start microphone to test signal
                                        </span>
                                    ) : meter?.clipping ? (
                                        <span className="font-medium text-destructive">Clipping detected — lower mic gain</span>
                                    ) : meter?.active ? (
                                        <span className="text-emerald-600 dark:text-emerald-400">Signal detected</span>
                                    ) : (
                                        "Speak into your microphone…"
                                    )}
                                </span>
                                {peakHoldDb !== null && (
                                    <span className="font-mono">Peak: {peakHoldDb.toFixed(1)} dBFS</span>
                                )}
                            </div>
                        </div>

                        <div className="space-y-2 rounded-lg border bg-card p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-medium">
                                    Playback Test Clip (up to 10s)
                                </span>
                                <div className="flex items-center gap-2">
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant={isRecordingClip ? "destructive" : "outline"}
                                        disabled={!micActive && !isRecordingClip}
                                        onClick={toggleMicTestClip}
                                    >
                                        {isRecordingClip ? (
                                            <>
                                                <Square className="size-3.5" aria-hidden />
                                                Stop ({formatDurationMs(clipElapsedMs)})
                                            </>
                                        ) : (
                                            <>
                                                <Play className="size-3.5" aria-hidden />
                                                Record Test Clip
                                            </>
                                        )}
                                    </Button>
                                    {micActive && (
                                        <Button type="button" size="sm" variant="ghost" onClick={stopMic}>
                                            Stop Mic
                                        </Button>
                                    )}
                                </div>
                            </div>
                            {clipUrl && (
                                <audio controls src={clipUrl} className="mt-2 w-full" />
                            )}
                        </div>

                        {audioSummary && (
                            <dl className="grid grid-cols-2 gap-2 rounded-lg border bg-card p-3 text-xs">
                                <div>
                                    <dt className="text-muted-foreground">Active Microphone</dt>
                                    <dd className="truncate font-medium" title={audioSummary.label}>
                                        {audioSummary.label}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-muted-foreground">Sample Rate</dt>
                                    <dd className="font-mono font-medium">
                                        {audioSummary.sampleRate ? `${audioSummary.sampleRate} Hz` : "Unknown"}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-muted-foreground">Channels</dt>
                                    <dd className="font-mono font-medium">{audioSummary.channelsLabel}</dd>
                                </div>
                                <div>
                                    <dt className="text-muted-foreground">Track State</dt>
                                    <dd className="font-mono font-medium capitalize">
                                        {audioSummary.readyState}
                                    </dd>
                                </div>
                            </dl>
                        )}
                    </section>
                </div>

                <section className="space-y-3 rounded-xl border p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <h2 className="text-sm font-semibold">
                                All Detected Devices ({inventory.cameras.length} cameras, {inventory.microphones.length} microphones)
                            </h2>
                            <p className="text-xs text-muted-foreground">
                                {!inventory.labelsUnlocked
                                    ? "Browsers hide hardware device names until you allow camera or microphone permission."
                                    : "Showing every connected camera, microphone, and audio output detected by your browser."}
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <Button type="button" size="sm" variant="outline" onClick={() => void copyReport()}>
                                {copiedReport ? <Check className="size-3.5" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
                                {copiedReport ? "Copied Report" : "Copy Report"}
                            </Button>
                            <Button type="button" size="sm" variant="outline" onClick={downloadReport}>
                                <Download className="size-3.5" aria-hidden />
                                Download .txt
                            </Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                        <div className="rounded-lg border bg-muted/20 p-3">
                            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                Cameras ({inventory.cameras.length})
                            </p>
                            {inventory.cameras.length === 0 ? (
                                <p className="text-xs text-muted-foreground">No cameras detected.</p>
                            ) : (
                                <ul className="space-y-1 text-xs">
                                    {inventory.cameras.map((cam) => (
                                        <li key={cam.deviceId || cam.index} className="flex items-start gap-1.5">
                                            <span className="font-mono text-muted-foreground">{cam.index}.</span>
                                            <span className="break-words">{cam.label}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        <div className="rounded-lg border bg-muted/20 p-3">
                            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                Microphones ({inventory.microphones.length})
                            </p>
                            {inventory.microphones.length === 0 ? (
                                <p className="text-xs text-muted-foreground">No microphones detected.</p>
                            ) : (
                                <ul className="space-y-1 text-xs">
                                    {inventory.microphones.map((mic) => (
                                        <li key={mic.deviceId || mic.index} className="flex items-start gap-1.5">
                                            <span className="font-mono text-muted-foreground">{mic.index}.</span>
                                            <span className="break-words">{mic.label}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        <div className="rounded-lg border bg-muted/20 p-3">
                            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                Speakers ({inventory.speakers.length})
                            </p>
                            {inventory.speakers.length === 0 ? (
                                <p className="text-xs text-muted-foreground">None listed by browser.</p>
                            ) : (
                                <ul className="space-y-1 text-xs">
                                    {inventory.speakers.map((spk) => (
                                        <li key={spk.deviceId || spk.index} className="flex items-start gap-1.5">
                                            <span className="font-mono text-muted-foreground">{spk.index}.</span>
                                            <span className="break-words">{spk.label}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <ShieldCheck className="size-4 text-emerald-600 dark:text-emerald-400" aria-hidden />
                        Camera video, audio levels, snapshots, and test playback clips stay strictly in your browser tab.
                    </div>
                </section>
            </div>
        </ToolFrame>
    );
}
