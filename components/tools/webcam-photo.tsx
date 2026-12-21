"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
    Camera,
    CameraOff,
    Check,
    Copy,
    Download,
    RefreshCw,
    ShieldCheck,
    Square,
    Timer,
    Trash2,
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
    VIDEO_RESOLUTION_PRESETS,
    buildVideoTrackConstraints,
    describeMediaError,
    normalizeMediaDevices,
    type NormalizedDeviceInventory,
    type VideoResolutionPresetId,
} from "@/lib/media-devices";
import { formatBytes } from "@/lib/screen-recorder";
import {
    PHOTO_ASPECTS,
    PHOTO_FILTERS,
    PHOTO_OUTPUT_FORMATS,
    PHOTO_TIMER_OPTIONS,
    clampPhotoQuality,
    computePhotoCropRect,
    getPhotoFilterCss,
    photoFilename,
    type PhotoAspectId,
    type PhotoFilterId,
    type PhotoMimeType,
} from "@/lib/webcam-photo";

interface CapturedPhoto {
    id: string;
    url: string;
    blob: Blob;
    filename: string;
    width: number;
    height: number;
    mimeType: PhotoMimeType;
    capturedAt: string;
}

const EMPTY_INVENTORY: NormalizedDeviceInventory = {
    cameras: [],
    microphones: [],
    speakers: [],
    labelsUnlocked: false,
};

export function WebcamPhotoPage() {
    const [inventory, setInventory] = useState<NormalizedDeviceInventory>(EMPTY_INVENTORY);
    const [selectedCameraId, setSelectedCameraId] = useState<string>("default");
    const [activeCameraName, setActiveCameraName] = useState<string>("");
    const [resolutionPreset, setResolutionPreset] = useState<VideoResolutionPresetId>("720p");
    const [mirrored, setMirrored] = useState(true);
    const [filterId, setFilterId] = useState<PhotoFilterId>("none");
    const [aspectId, setAspectId] = useState<PhotoAspectId>("native");
    const [timerSeconds, setTimerSeconds] = useState<number>(0);
    const [outputFormat, setOutputFormat] = useState<PhotoMimeType>("image/png");
    const [quality, setQuality] = useState<number>(0.92);

    const [cameraActive, setCameraActive] = useState(false);
    const [countdown, setCountdown] = useState<number | null>(null);
    const [photos, setPhotos] = useState<CapturedPhoto[]>([]);
    const [copiedPhotoId, setCopiedPhotoId] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const videoRef = useRef<HTMLVideoElement | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const countdownIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const photosRef = useRef<CapturedPhoto[]>([]);
    const cameraRequestIdRef = useRef(0);

    useEffect(() => {
        photosRef.current = photos;
    }, [photos]);

    const refreshDevices = useCallback(async () => {
        if (typeof navigator === "undefined" || !navigator.mediaDevices?.enumerateDevices) return;
        try {
            const list = await navigator.mediaDevices.enumerateDevices();
            setInventory(normalizeMediaDevices(list));
        } catch {
            // Ignore pre-permission enumeration rejections.
        }
    }, []);

    const cancelCountdown = useCallback(() => {
        if (countdownIntervalRef.current !== null) {
            clearInterval(countdownIntervalRef.current);
            countdownIntervalRef.current = null;
        }
        setCountdown(null);
    }, []);

    const stopCamera = useCallback(() => {
        cameraRequestIdRef.current += 1;
        cancelCountdown();
        streamRef.current?.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }
        setCameraActive(false);
        setActiveCameraName("");
    }, [cancelCountdown]);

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
            for (const photo of photosRef.current) {
                URL.revokeObjectURL(photo.url);
            }
        };
    }, [stopCamera]);

    const startCamera = useCallback(
        async (overrideCameraId?: string, overridePreset?: VideoResolutionPresetId) => {
            setError(null);
            if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
                setError(describeMediaError({ name: "NotSupportedError" }, "camera").description);
                return;
            }
            stopCamera();
            const requestId = cameraRequestIdRef.current + 1;
            cameraRequestIdRef.current = requestId;
            const devId = overrideCameraId ?? selectedCameraId;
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
                streamRef.current = stream;
                const track = stream.getVideoTracks()[0];
                if (!track) throw new Error("No video track was returned.");
                const settings = track.getSettings();
                setActiveCameraName(track.label || "Camera");
                if (settings.deviceId) setSelectedCameraId(settings.deviceId);
                setCameraActive(true);
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    await videoRef.current.play().catch(() => undefined);
                }
                if (cameraRequestIdRef.current !== requestId) return;
                void refreshDevices();
            } catch (err) {
                stream?.getTracks().forEach((track) => track.stop());
                if (streamRef.current === stream) streamRef.current = null;
                if (cameraRequestIdRef.current === requestId) {
                    setError(describeMediaError(err, "camera").description);
                }
            }
        },
        [refreshDevices, resolutionPreset, selectedCameraId, stopCamera],
    );

    const captureNow = useCallback(async () => {
        const video = videoRef.current;
        if (!video || !video.videoWidth || !video.videoHeight) {
            setError("Wait for the camera preview to render a frame before capturing.");
            return;
        }
        setError(null);
        const crop = computePhotoCropRect(video.videoWidth, video.videoHeight, aspectId);
        const canvas = document.createElement("canvas");
        canvas.width = crop.sw;
        canvas.height = crop.sh;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
            setError("2D canvas context is unavailable in this browser.");
            return;
        }

        ctx.filter = getPhotoFilterCss(filterId);
        if (mirrored) {
            ctx.translate(crop.sw, 0);
            ctx.scale(-1, 1);
            const mirroredSx = video.videoWidth - crop.sx - crop.sw;
            ctx.drawImage(video, mirroredSx, crop.sy, crop.sw, crop.sh, 0, 0, crop.sw, crop.sh);
        } else {
            ctx.drawImage(video, crop.sx, crop.sy, crop.sw, crop.sh, 0, 0, crop.sw, crop.sh);
        }

        const q = clampPhotoQuality(quality);
        const blob = await new Promise<Blob | null>((resolve) =>
            canvas.toBlob(resolve, outputFormat, outputFormat === "image/png" ? undefined : q),
        );
        if (!blob) {
            setError("Could not encode the captured frame.");
            return;
        }

        const now = new Date();
        const url = URL.createObjectURL(blob);
        const entry: CapturedPhoto = {
            id: `${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
            url,
            blob,
            filename: photoFilename(outputFormat, now),
            width: crop.sw,
            height: crop.sh,
            mimeType: outputFormat,
            capturedAt: now.toLocaleTimeString(),
        };
        setPhotos((prev) => [entry, ...prev]);
    }, [aspectId, filterId, mirrored, outputFormat, quality]);

    const handleCaptureClick = () => {
        if (countdown !== null) {
            cancelCountdown();
            return;
        }
        if (!cameraActive) return;
        if (timerSeconds <= 0) {
            void captureNow();
            return;
        }
        let remaining = timerSeconds;
        setCountdown(remaining);
        countdownIntervalRef.current = setInterval(() => {
            remaining -= 1;
            if (remaining <= 0) {
                cancelCountdown();
                void captureNow();
            } else {
                setCountdown(remaining);
            }
        }, 1000);
    };

    const deletePhoto = (id: string) => {
        setPhotos((prev) => {
            const found = prev.find((item) => item.id === id);
            if (found) URL.revokeObjectURL(found.url);
            return prev.filter((item) => item.id !== id);
        });
    };

    const clearGallery = () => {
        for (const photo of photos) {
            URL.revokeObjectURL(photo.url);
        }
        setPhotos([]);
    };

    const copyPhotoToClipboard = async (photo: CapturedPhoto) => {
        try {
            if (typeof ClipboardItem === "undefined" || !navigator.clipboard?.write) {
                setError("Copying images directly to the clipboard is not supported in this browser. Use Download instead.");
                return;
            }
            let pngBlob = photo.blob;
            if (photo.mimeType !== "image/png") {
                const bitmap = await createImageBitmap(photo.blob);
                try {
                    const canvas = document.createElement("canvas");
                    canvas.width = bitmap.width;
                    canvas.height = bitmap.height;
                    const ctx = canvas.getContext("2d");
                    if (!ctx) throw new Error("Canvas unavailable");
                    ctx.drawImage(bitmap, 0, 0);
                    const converted = await new Promise<Blob | null>((resolve) =>
                        canvas.toBlob(resolve, "image/png"),
                    );
                    if (!converted) throw new Error("PNG conversion failed");
                    pngBlob = converted;
                } finally {
                    bitmap.close();
                }
            }
            await navigator.clipboard.write([new ClipboardItem({ "image/png": pngBlob })]);
            setCopiedPhotoId(photo.id);
            window.setTimeout(() => {
                setCopiedPhotoId((current) => (current === photo.id ? null : current));
            }, 1500);
        } catch {
            setError("Could not copy image to clipboard. Try downloading the file instead.");
        }
    };

    return (
        <ToolFrame
            name="Webcam Photo"
            description="Take photos with your webcam, apply live filters, crop ratios, mirror flip, and countdown timers, and download PNG, JPEG, or WebP images locally in your browser."
            gridClassName="grid-cols-[minmax(0,1fr)_minmax(0,56rem)_minmax(0,1fr)]"
        >
            <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                        <Button
                            type="button"
                            onClick={() => (cameraActive ? stopCamera() : void startCamera())}
                            variant={cameraActive ? "destructive" : "default"}
                        >
                            {cameraActive ? (
                                <>
                                    <Square className="size-4" aria-hidden />
                                    Stop Camera
                                </>
                            ) : (
                                <>
                                    <Camera className="size-4" aria-hidden />
                                    Start Camera
                                </>
                            )}
                        </Button>
                        <Button
                            type="button"
                            disabled={!cameraActive}
                            variant="secondary"
                            onClick={handleCaptureClick}
                        >
                            {countdown !== null ? (
                                <>
                                    <Timer className="size-4" aria-hidden />
                                    Cancel ({countdown}s)
                                </>
                            ) : (
                                <>
                                    <Camera className="size-4" aria-hidden />
                                    {timerSeconds > 0 ? `Capture (${timerSeconds}s)` : "Take Photo"}
                                </>
                            )}
                        </Button>
                    </div>

                    <div className="flex items-center gap-2">
                        {activeCameraName && <Badge variant="outline">{activeCameraName}</Badge>}
                        <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            onClick={() => void refreshDevices()}
                        >
                            <RefreshCw className="size-3.5" aria-hidden />
                            Refresh Cameras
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
                        <Label htmlFor="photo-camera">Camera ({inventory.cameras.length} detected)</Label>
                        <Select
                            value={selectedCameraId}
                            onValueChange={(value) => {
                                setSelectedCameraId(value);
                                if (cameraActive) void startCamera(value, resolutionPreset);
                            }}
                        >
                            <SelectTrigger id="photo-camera" className="w-full">
                                <SelectValue placeholder="Default Camera" />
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
                        <Label htmlFor="photo-res">Resolution</Label>
                        <Select
                            value={resolutionPreset}
                            onValueChange={(value) => {
                                const next = value as VideoResolutionPresetId;
                                setResolutionPreset(next);
                                if (cameraActive) void startCamera(selectedCameraId, next);
                            }}
                        >
                            <SelectTrigger id="photo-res" className="w-full">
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
                        <Label htmlFor="photo-aspect">Aspect Crop</Label>
                        <Select value={aspectId} onValueChange={(v) => setAspectId(v as PhotoAspectId)}>
                            <SelectTrigger id="photo-aspect" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {PHOTO_ASPECTS.map((aspect) => (
                                    <SelectItem key={aspect.id} value={aspect.id}>
                                        {aspect.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="min-w-0 space-y-1.5">
                        <Label htmlFor="photo-format">Format</Label>
                        <Select
                            value={outputFormat}
                            onValueChange={(v) => setOutputFormat(v as PhotoMimeType)}
                        >
                            <SelectTrigger id="photo-format" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {PHOTO_OUTPUT_FORMATS.map((fmt) => (
                                    <SelectItem key={fmt.mime} value={fmt.mime}>
                                        {fmt.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-muted/20 px-4 py-3">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-medium text-muted-foreground">Filter:</span>
                        {PHOTO_FILTERS.map((filter) => (
                            <Button
                                key={filter.id}
                                type="button"
                                size="sm"
                                variant={filterId === filter.id ? "default" : "outline"}
                                className="h-7 px-2.5 text-xs"
                                onClick={() => setFilterId(filter.id)}
                            >
                                {filter.label}
                            </Button>
                        ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-1.5">
                            <span className="text-xs text-muted-foreground">Timer:</span>
                            {PHOTO_TIMER_OPTIONS.map((sec) => (
                                <Button
                                    key={sec}
                                    type="button"
                                    size="sm"
                                    variant={timerSeconds === sec ? "secondary" : "ghost"}
                                    className="h-7 px-2 text-xs"
                                    onClick={() => setTimerSeconds(sec)}
                                >
                                    {sec === 0 ? "Off" : `${sec}s`}
                                </Button>
                            ))}
                        </div>

                        <div className="flex items-center gap-2">
                            <Switch
                                id="photo-mirror"
                                checked={mirrored}
                                onCheckedChange={setMirrored}
                            />
                            <Label htmlFor="photo-mirror" className="cursor-pointer text-xs">
                                Mirror
                            </Label>
                        </div>
                    </div>
                </div>

                {outputFormat !== "image/png" && (
                    <div className="flex items-center gap-3 rounded-lg border px-4 py-2.5 text-xs">
                        <Label htmlFor="photo-quality" className="shrink-0">
                            Quality ({Math.round(quality * 100)}%)
                        </Label>
                        <input
                            id="photo-quality"
                            type="range"
                            min={0.5}
                            max={1}
                            step={0.02}
                            value={quality}
                            onChange={(e) => setQuality(Number(e.target.value))}
                            className="w-full max-w-xs"
                        />
                    </div>
                )}

                <div className="relative aspect-video w-full overflow-hidden rounded-xl border bg-black/90">
                    <video
                        ref={videoRef}
                        autoPlay
                        muted
                        playsInline
                        style={{ filter: getPhotoFilterCss(filterId) }}
                        className={`h-full w-full object-contain ${mirrored ? "-scale-x-100" : ""} ${
                            cameraActive ? "block" : "hidden"
                        }`}
                    />
                    {countdown !== null && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                            <span className="rounded-full bg-background/90 px-8 py-4 font-mono text-5xl font-bold text-foreground shadow-lg">
                                {countdown}
                            </span>
                        </div>
                    )}
                    {!cameraActive && (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-sm text-muted-foreground">
                            <CameraOff className="size-10 opacity-60" aria-hidden />
                            <p>
                                Click <strong>Start Camera</strong> to preview your webcam and take photos locally.
                            </p>
                        </div>
                    )}
                </div>

                <section className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="text-sm font-semibold">
                            Captured Photos ({photos.length})
                        </h2>
                        {photos.length > 0 && (
                            <Button type="button" size="sm" variant="ghost" onClick={clearGallery}>
                                <Trash2 className="size-3.5" aria-hidden />
                                Clear All
                            </Button>
                        )}
                    </div>

                    {photos.length === 0 ? (
                        <div className="rounded-xl border border-dashed p-6 text-center text-xs text-muted-foreground">
                            Captured photos appear here for instant preview, clipboard copy, or download.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {photos.map((photo) => (
                                <div
                                    key={photo.id}
                                    className="overflow-hidden rounded-xl border bg-muted/20"
                                >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={photo.url}
                                        alt={`Captured at ${photo.capturedAt}`}
                                        className="aspect-video w-full bg-black/80 object-contain"
                                    />
                                    <div className="space-y-2 p-3">
                                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                                            <span className="font-mono">
                                                {photo.width}×{photo.height}
                                            </span>
                                            <span>{formatBytes(photo.blob.size)}</span>
                                        </div>
                                        <div className="flex flex-wrap gap-1.5">
                                            <Button asChild size="sm" className="h-7 flex-1 text-xs">
                                                <a href={photo.url} download={photo.filename}>
                                                    <Download className="size-3.5" aria-hidden />
                                                    Download
                                                </a>
                                            </Button>
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="outline"
                                                className="h-7 text-xs"
                                                onClick={() => void copyPhotoToClipboard(photo)}
                                            >
                                                {copiedPhotoId === photo.id ? (
                                                    <Check className="size-3.5" aria-hidden />
                                                ) : (
                                                    <Copy className="size-3.5" aria-hidden />
                                                )}
                                                {copiedPhotoId === photo.id ? "Copied" : "Copy"}
                                            </Button>
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="ghost"
                                                aria-label="Delete captured photo"
                                                className="h-7 px-2"
                                                onClick={() => deletePhoto(photo.id)}
                                            >
                                                <Trash2 className="size-3.5" aria-hidden />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <ShieldCheck className="size-4 text-emerald-600 dark:text-emerald-400" aria-hidden />
                    Webcam frames and captured photos are processed in your browser and never uploaded.
                </div>
            </div>
        </ToolFrame>
    );
}
