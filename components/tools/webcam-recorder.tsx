"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
    Camera,
    CameraOff,
    Download,
    Pause,
    Play,
    RefreshCw,
    ShieldCheck,
    Square,
    Trash2,
    Video,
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
    VIDEO_RECORDER_MIME_CANDIDATES,
    VIDEO_RESOLUTION_PRESETS,
    analyzeAudioSamples,
    buildAudioTrackConstraints,
    buildVideoTrackConstraints,
    describeMediaError,
    formatDurationMs,
    normalizeMediaDevices,
    pickSupportedMime,
    type AudioMeterStats,
    type NormalizedDeviceInventory,
    type VideoResolutionPresetId,
} from "@/lib/media-devices";
import { formatBytes } from "@/lib/screen-recorder";
import {
    VIDEO_BITRATE_PRESETS,
    buildWebcamRecorderOptions,
    webcamRecordingFilename,
    type VideoBitratePresetId,
} from "@/lib/webcam-recorder";

interface RecordedVideoClip {
    id: string;
    url: string;
    filename: string;
    mimeType: string;
    size: number;
    durationMs: number;
    resolution: string;
    createdAt: string;
}

const EMPTY_INVENTORY: NormalizedDeviceInventory = {
    cameras: [],
    microphones: [],
    speakers: [],
    labelsUnlocked: false,
};

export function WebcamRecorderPage() {
    const [inventory, setInventory] = useState<NormalizedDeviceInventory>(EMPTY_INVENTORY);
    const [selectedCameraId, setSelectedCameraId] = useState<string>("default");
    const [selectedMicId, setSelectedMicId] = useState<string>("default");
    const [resolutionPreset, setResolutionPreset] = useState<VideoResolutionPresetId>("720p");
    const [qualityPreset, setQualityPreset] = useState<VideoBitratePresetId>("standard");
    const [mirrored, setMirrored] = useState(true);

    const [previewActive, setPreviewActive] = useState(false);
    const [activeCameraName, setActiveCameraName] = useState("");
    const [activeResolution, setActiveResolution] = useState("");
    const [recordStatus, setRecordStatus] = useState<"idle" | "recording" | "paused">("idle");
    const [elapsedMs, setElapsedMs] = useState(0);
    const [meter, setMeter] = useState<AudioMeterStats | null>(null);
    const [clips, setClips] = useState<RecordedVideoClip[]>([]);
    const [error, setError] = useState<string | null>(null);

    const videoRef = useRef<HTMLVideoElement | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const recorderRef = useRef<MediaRecorder | null>(null);
    const audioContextRef = useRef<AudioContext | null>(null);
    const rafRef = useRef<number | null>(null);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const chunksRef = useRef<Blob[]>([]);
    const elapsedAccumRef = useRef(0);
    const lastResumedAtRef = useRef(0);
    const requestIdRef = useRef(0);
    const recordStatusRef = useRef<"idle" | "recording" | "paused">("idle");
    const clipsRef = useRef<RecordedVideoClip[]>([]);

    useEffect(() => {
        recordStatusRef.current = recordStatus;
    }, [recordStatus]);

    useEffect(() => {
        clipsRef.current = clips;
    }, [clips]);

    const refreshDevices = useCallback(async () => {
        if (typeof navigator === "undefined" || !navigator.mediaDevices?.enumerateDevices) return;
        try {
            const list = await navigator.mediaDevices.enumerateDevices();
            setInventory(normalizeMediaDevices(list));
        } catch {
            // Ignore pre-permission device enumeration rejections.
        }
    }, []);

    const stopAudioMeter = useCallback(() => {
        if (rafRef.current !== null) {
            cancelAnimationFrame(rafRef.current);
            rafRef.current = null;
        }
        if (audioContextRef.current) {
            void audioContextRef.current.close();
            audioContextRef.current = null;
        }
        setMeter(null);
    }, []);

    const stopPreview = useCallback(() => {
        requestIdRef.current += 1;
        if (timerRef.current !== null) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
        const rec = recorderRef.current;
        if (rec && rec.state !== "inactive") {
            rec.onstop = null;
            rec.stop();
        }
        recorderRef.current = null;
        stopAudioMeter();
        streamRef.current?.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }
        setPreviewActive(false);
        setActiveCameraName("");
        setActiveResolution("");
        setRecordStatus("idle");
        setElapsedMs(0);
    }, [stopAudioMeter]);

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
            stopPreview();
            for (const clip of clipsRef.current) {
                URL.revokeObjectURL(clip.url);
            }
        };
    }, [stopPreview]);

    const openStream = useCallback(
        async (
            overrideCam?: string,
            overrideMic?: string,
            overrideRes?: VideoResolutionPresetId,
        ): Promise<MediaStream | null> => {
            setError(null);
            if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
                setError(describeMediaError({ name: "NotSupportedError" }, "camera").description);
                return null;
            }
            stopPreview();
            const requestId = requestIdRef.current + 1;
            requestIdRef.current = requestId;

            const camId = overrideCam ?? selectedCameraId;
            const micId = overrideMic ?? selectedMicId;
            const res = overrideRes ?? resolutionPreset;

            let stream: MediaStream | null = null;
            try {
                stream = await navigator.mediaDevices.getUserMedia({
                    video: buildVideoTrackConstraints({
                        deviceId: camId === "default" ? undefined : camId,
                        preset: res,
                    }),
                    audio:
                        micId === "none"
                            ? false
                            : buildAudioTrackConstraints({
                                  deviceId: micId === "default" ? undefined : micId,
                                  echoCancellation: true,
                                  noiseSuppression: true,
                                  autoGainControl: true,
                              }),
                });
                if (requestIdRef.current !== requestId) {
                    stream.getTracks().forEach((track) => track.stop());
                    return null;
                }
                streamRef.current = stream;
                const vTrack = stream.getVideoTracks()[0];
                if (!vTrack) throw new Error("No camera video track was returned.");
                const vSettings = vTrack.getSettings();
                setActiveCameraName(vTrack.label || "Camera");
                setActiveResolution(
                    vSettings.width && vSettings.height
                        ? `${vSettings.width}×${vSettings.height}`
                        : "",
                );
                if (vSettings.deviceId) setSelectedCameraId(vSettings.deviceId);
                const aTrack = stream.getAudioTracks()[0];
                if (aTrack) {
                    const aSettings = aTrack.getSettings();
                    if (aSettings.deviceId && micId !== "none") {
                        setSelectedMicId(aSettings.deviceId);
                    }
                    if (typeof AudioContext !== "undefined") {
                        const ctx = new AudioContext();
                        audioContextRef.current = ctx;
                        const source = ctx.createMediaStreamSource(stream);
                        const analyser = ctx.createAnalyser();
                        analyser.fftSize = 1024;
                        source.connect(analyser);
                        const buf = new Float32Array(analyser.fftSize);
                        const tick = () => {
                            if (!streamRef.current || requestIdRef.current !== requestId) return;
                            analyser.getFloatTimeDomainData(buf);
                            setMeter(analyzeAudioSamples(buf));
                            rafRef.current = requestAnimationFrame(tick);
                        };
                        rafRef.current = requestAnimationFrame(tick);
                    }
                }
                setPreviewActive(true);
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    await videoRef.current.play().catch(() => undefined);
                }
                void refreshDevices();
                return stream;
            } catch (err) {
                stream?.getTracks().forEach((track) => track.stop());
                if (streamRef.current === stream) streamRef.current = null;
                if (requestIdRef.current === requestId) {
                    setError(describeMediaError(err, "media").description);
                }
                return null;
            }
        },
        [refreshDevices, resolutionPreset, selectedCameraId, selectedMicId, stopPreview],
    );

    const startRecording = async () => {
        setError(null);
        if (typeof MediaRecorder === "undefined") {
            setError(describeMediaError({ name: "NotSupportedError" }, "camera").description);
            return;
        }
        const stream = streamRef.current ?? (await openStream());
        if (!stream) return;

        const mimeType = pickSupportedMime(VIDEO_RECORDER_MIME_CANDIDATES, (candidate) =>
            MediaRecorder.isTypeSupported(candidate),
        );
        try {
            const options = buildWebcamRecorderOptions(mimeType, qualityPreset);
            const recorder = new MediaRecorder(stream, options);
            recorderRef.current = recorder;
            chunksRef.current = [];
            elapsedAccumRef.current = 0;
            lastResumedAtRef.current = Date.now();
            setElapsedMs(0);

            const vSettings = stream.getVideoTracks()[0]?.getSettings();
            const clipResolution =
                vSettings?.width && vSettings?.height
                    ? `${vSettings.width}×${vSettings.height}`
                    : "Unknown";

            recorder.ondataavailable = (event) => {
                if (event.data.size > 0) chunksRef.current.push(event.data);
            };
            recorder.onstop = () => {
                if (timerRef.current !== null) {
                    clearInterval(timerRef.current);
                    timerRef.current = null;
                }
                const durationMs =
                    recordStatusRef.current === "recording"
                        ? elapsedAccumRef.current + (Date.now() - lastResumedAtRef.current)
                        : elapsedAccumRef.current;
                const chunks = chunksRef.current;
                chunksRef.current = [];
                recorderRef.current = null;
                setRecordStatus("idle");
                setElapsedMs(0);

                if (!chunks.length) return;
                const actualMime = recorder.mimeType || mimeType || "video/webm";
                const blob = new Blob(chunks, { type: actualMime });
                const now = new Date();
                const entry: RecordedVideoClip = {
                    id: `${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
                    url: URL.createObjectURL(blob),
                    filename: webcamRecordingFilename(actualMime, now),
                    mimeType: actualMime,
                    size: blob.size,
                    durationMs,
                    resolution: clipResolution,
                    createdAt: now.toLocaleTimeString(),
                };
                setClips((prev) => [entry, ...prev]);
            };

            recorder.start(250);
            setRecordStatus("recording");
            timerRef.current = setInterval(() => {
                if (recordStatusRef.current === "recording") {
                    setElapsedMs(elapsedAccumRef.current + (Date.now() - lastResumedAtRef.current));
                }
            }, 200);
        } catch (err) {
            setError(describeMediaError(err, "camera").description);
        }
    };

    const togglePause = () => {
        const rec = recorderRef.current;
        if (!rec) return;
        if (rec.state === "recording") {
            rec.pause();
            elapsedAccumRef.current += Date.now() - lastResumedAtRef.current;
            setElapsedMs(elapsedAccumRef.current);
            setRecordStatus("paused");
        } else if (rec.state === "paused") {
            rec.resume();
            lastResumedAtRef.current = Date.now();
            setRecordStatus("recording");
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
            name="Webcam Recorder"
            description="Record video and microphone audio from your webcam directly in your browser with camera/mic selection, resolution and bitrate presets, pause/resume, and local download."
            gridClassName="grid-cols-[minmax(0,1fr)_minmax(0,56rem)_minmax(0,1fr)]"
        >
            <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                        {recordStatus === "idle" ? (
                            <>
                                <Button
                                    type="button"
                                    variant={previewActive ? "outline" : "secondary"}
                                    onClick={() => (previewActive ? stopPreview() : void openStream())}
                                >
                                    <Camera className="size-4" aria-hidden />
                                    {previewActive ? "Stop Preview" : "Preview Camera"}
                                </Button>
                                <Button type="button" onClick={() => void startRecording()}>
                                    <Video className="size-4" aria-hidden />
                                    Start Recording
                                </Button>
                            </>
                        ) : (
                            <>
                                <Button type="button" variant="outline" onClick={togglePause}>
                                    {recordStatus === "paused" ? (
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
                        {activeCameraName && (
                            <Badge variant="outline">
                                {activeCameraName}
                                {activeResolution ? ` · ${activeResolution}` : ""}
                            </Badge>
                        )}
                        <Badge
                            variant={recordStatus === "recording" ? "destructive" : "secondary"}
                            className="font-mono"
                        >
                            {recordStatus === "idle"
                                ? "Ready"
                                : `${recordStatus === "paused" ? "Paused" : "REC"} · ${formatDurationMs(elapsedMs)}`}
                        </Badge>
                        <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            disabled={recordStatus !== "idle"}
                            onClick={() => void refreshDevices()}
                        >
                            <RefreshCw className="size-3.5" aria-hidden />
                            Refresh Devices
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

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="min-w-0 space-y-1.5">
                        <Label htmlFor="rec-camera">Camera ({inventory.cameras.length} detected)</Label>
                        <Select
                            value={selectedCameraId}
                            disabled={recordStatus !== "idle"}
                            onValueChange={(value) => {
                                setSelectedCameraId(value);
                                if (previewActive) {
                                    void openStream(value, selectedMicId, resolutionPreset);
                                }
                            }}
                        >
                            <SelectTrigger id="rec-camera" className="w-full">
                                <SelectValue placeholder="Default Camera" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="default">Default Camera</SelectItem>
                                {inventory.cameras.map((cam) => (
                                    <SelectItem
                                        key={cam.deviceId || `cam-${cam.index}`}
                                        value={cam.deviceId || `__unlabeled-cam-${cam.index}`}
                                        disabled={!cam.deviceId}
                                    >
                                        {cam.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="min-w-0 space-y-1.5">
                        <Label htmlFor="rec-mic">
                            Microphone ({inventory.microphones.length} detected)
                        </Label>
                        <Select
                            value={selectedMicId}
                            disabled={recordStatus !== "idle"}
                            onValueChange={(value) => {
                                setSelectedMicId(value);
                                if (previewActive) {
                                    void openStream(selectedCameraId, value, resolutionPreset);
                                }
                            }}
                        >
                            <SelectTrigger id="rec-mic" className="w-full">
                                <SelectValue placeholder="Default Microphone" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="default">Default Microphone</SelectItem>
                                <SelectItem value="none">No audio (video only)</SelectItem>
                                {inventory.microphones.map((mic) => (
                                    <SelectItem
                                        key={mic.deviceId || `mic-${mic.index}`}
                                        value={mic.deviceId || `__unlabeled-mic-${mic.index}`}
                                        disabled={!mic.deviceId}
                                    >
                                        {mic.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="min-w-0 space-y-1.5">
                        <Label htmlFor="rec-res">Resolution</Label>
                        <Select
                            value={resolutionPreset}
                            disabled={recordStatus !== "idle"}
                            onValueChange={(value) => {
                                const next = value as VideoResolutionPresetId;
                                setResolutionPreset(next);
                                if (previewActive) {
                                    void openStream(selectedCameraId, selectedMicId, next);
                                }
                            }}
                        >
                            <SelectTrigger id="rec-res" className="w-full">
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

                    <div className="min-w-0 space-y-1.5">
                        <Label htmlFor="rec-quality">Bitrate</Label>
                        <Select
                            value={qualityPreset}
                            disabled={recordStatus !== "idle"}
                            onValueChange={(v) => setQualityPreset(v as VideoBitratePresetId)}
                        >
                            <SelectTrigger id="rec-quality" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {VIDEO_BITRATE_PRESETS.map((preset) => (
                                    <SelectItem key={preset.id} value={preset.id}>
                                        {preset.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-muted/20 px-4 py-2.5 text-xs">
                    <div className="flex items-center gap-2">
                        <Switch
                            id="rec-mirror"
                            checked={mirrored}
                            onCheckedChange={setMirrored}
                        />
                        <Label htmlFor="rec-mirror" className="cursor-pointer">
                            Mirror live preview (recorded video stays unmirrored)
                        </Label>
                    </div>

                    {selectedMicId !== "none" && (
                        <div className="flex items-center gap-2">
                            <Volume2 className="size-3.5 text-muted-foreground" aria-hidden />
                            <div className="h-2 w-24 overflow-hidden rounded-full bg-muted">
                                <div
                                    className="h-full bg-emerald-500 transition-all duration-75"
                                    style={{ width: `${meter?.percent ?? 0}%` }}
                                />
                            </div>
                        </div>
                    )}
                </div>

                <div className="relative aspect-video w-full overflow-hidden rounded-xl border bg-black/90">
                    <video
                        ref={videoRef}
                        autoPlay
                        muted
                        playsInline
                        className={`h-full w-full object-contain ${mirrored ? "-scale-x-100" : ""} ${
                            previewActive ? "block" : "hidden"
                        }`}
                    />
                    {!previewActive && (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-sm text-muted-foreground">
                            <CameraOff className="size-10 opacity-60" aria-hidden />
                            <p>
                                Click <strong>Preview Camera</strong> or <strong>Start Recording</strong> to capture webcam video and microphone audio locally.
                            </p>
                        </div>
                    )}
                </div>

                <section className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="text-sm font-semibold">Recorded Videos ({clips.length})</h2>
                        {clips.length > 0 && (
                            <Button type="button" size="sm" variant="ghost" onClick={clearClips}>
                                <Trash2 className="size-3.5" aria-hidden />
                                Clear All
                            </Button>
                        )}
                    </div>

                    {clips.length === 0 ? (
                        <div className="rounded-xl border border-dashed p-6 text-center text-xs text-muted-foreground">
                            Finished webcam recordings appear here for instant playback and local download.
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {clips.map((clip) => (
                                <div key={clip.id} className="space-y-3 rounded-xl border bg-muted/20 p-4">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div className="min-w-0">
                                            <p className="truncate font-mono text-xs font-semibold">
                                                {clip.filename}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {clip.createdAt} · {clip.resolution} ·{" "}
                                                {formatDurationMs(clip.durationMs)} ·{" "}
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
                                    <video controls src={clip.url} className="aspect-video w-full rounded-lg bg-black" />
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <ShieldCheck className="size-4 text-emerald-600 dark:text-emerald-400" aria-hidden />
                    Webcam video and microphone audio are recorded inside your browser and never uploaded.
                </div>
            </div>
        </ToolFrame>
    );
}
