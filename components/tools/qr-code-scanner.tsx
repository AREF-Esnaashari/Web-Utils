"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
    AlertCircle,
    Camera,
    CameraOff,
    Check,
    Copy,
    ExternalLink,
    History,
    ImageUp,
    QrCode,
    RotateCcw,
    ShieldCheck,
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    buildVideoTrackConstraints,
    describeMediaError,
    normalizeMediaDevices,
    type NormalizedDeviceInventory,
} from "@/lib/media-devices";
import {
    buildQrHit,
    createZxingQrDecoder,
    decodeQrRgbaWithZxing,
    detectNativeQrSupport,
    validateQrImageFile,
    type NativeBarcodeDetectorConstructor,
    type NativeQrSupport,
    type QrDecodeHit,
    type ZxingQrSessionDecoder,
} from "@/lib/qr-scanner";

const TOOL_NAME = "QR Code Scanner";
const TOOL_DESCRIPTION =
    "Scan QR codes from your live camera, uploaded images (PNG, JPEG, WebP, SVG), or clipboard screenshots directly in your browser. Inspect URLs, Wi-Fi networks, 2FA URIs, vCards, and plain text without uploading anything.";

const MAX_CANVAS_EDGE = 2000;
const CAMERA_SCAN_INTERVAL_MS = 110;
const MAX_SESSION_HISTORY = 25;

type InputSourceTab = "image" | "camera";
type ScanSourceKind = "upload" | "paste" | "camera";

interface QrResultRecord extends QrDecodeHit {
    id: string;
    source: ScanSourceKind;
    scannedAt: string;
}

const EMPTY_INVENTORY: NormalizedDeviceInventory = {
    cameras: [],
    microphones: [],
    speakers: [],
    labelsUnlocked: false,
};

function loadImageElement(objectUrl: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () =>
            reject(
                new Error(
                    "Could not decode image file. Make sure it is a valid PNG, JPEG, WebP, or SVG.",
                ),
            );
        img.src = objectUrl;
    });
}

function drawBoundedImageToCanvas(
    img: HTMLImageElement,
): { canvas: HTMLCanvasElement; imageData: ImageData; width: number; height: number } {
    const natW = img.naturalWidth || img.width;
    const natH = img.naturalHeight || img.height;
    if (natW <= 0 || natH <= 0) {
        throw new Error("Loaded image has zero width or height.");
    }
    const scale = Math.min(1, MAX_CANVAS_EDGE / Math.max(natW, natH));
    const width = Math.max(1, Math.round(natW * scale));
    const height = Math.max(1, Math.round(natH * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) {
        throw new Error("Browser 2D canvas is unavailable for QR decoding.");
    }
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);
    const imageData = ctx.getImageData(0, 0, width, height);
    return { canvas, imageData, width, height };
}

async function decodeQrWithNative(source: ImageBitmapSource): Promise<QrDecodeHit | null> {
    const ctor = (
        globalThis as unknown as { BarcodeDetector?: NativeBarcodeDetectorConstructor }
    ).BarcodeDetector;
    if (typeof ctor !== "function") return null;

    const detector = new ctor({ formats: ["qr_code"] });
    const detections = await detector.detect(source);
    for (const det of detections) {
        const raw = det.rawValue;
        if (typeof raw === "string" && raw.length > 0) {
            return buildQrHit(raw, "barcode-detector");
        }
    }
    return null;
}

export function QrCodeScannerPage() {
    const [activeTab, setActiveTab] = useState<InputSourceTab>("image");
    const [nativeSupport, setNativeSupport] = useState<NativeQrSupport | null>(null);

    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [previewMeta, setPreviewMeta] = useState<{ name: string; width: number; height: number } | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isDecoding, setIsDecoding] = useState(false);
    const [noQrFound, setNoQrFound] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [result, setResult] = useState<QrResultRecord | null>(null);
    const [copiedKey, setCopiedKey] = useState<string | null>(null);
    const [keepSessionHistory, setKeepSessionHistory] = useState(false);
    const [sessionHistory, setSessionHistory] = useState<QrResultRecord[]>([]);

    const [inventory, setInventory] = useState<NormalizedDeviceInventory>(EMPTY_INVENTORY);
    const [selectedCameraId, setSelectedCameraId] = useState<string>("default");
    const [activeCameraName, setActiveCameraName] = useState<string>("");
    const [cameraActive, setCameraActive] = useState(false);
    const [autoStopOnMatch, setAutoStopOnMatch] = useState(true);

    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const rafIdRef = useRef<number | null>(null);
    const cameraCanvasRef = useRef<HTMLCanvasElement | null>(null);
    const zxingSessionRef = useRef<ZxingQrSessionDecoder | null>(null);
    const previewUrlRef = useRef<string | null>(null);
    const cameraRequestIdRef = useRef(0);
    const imageRequestIdRef = useRef(0);
    const lastCameraAttemptAtRef = useRef(0);

    useEffect(() => {
        previewUrlRef.current = previewUrl;
    }, [previewUrl]);

    useEffect(() => {
        let cancelled = false;
        void detectNativeQrSupport().then((support) => {
            if (!cancelled) setNativeSupport(support);
        });
        return () => {
            cancelled = true;
        };
    }, []);

    const refreshDevices = useCallback(async () => {
        if (typeof navigator === "undefined" || !navigator.mediaDevices?.enumerateDevices) return;
        try {
            const list = await navigator.mediaDevices.enumerateDevices();
            setInventory(normalizeMediaDevices(list));
        } catch {
            // Ignore pre-permission enumeration rejections.
        }
    }, []);

    const cancelScanLoop = useCallback(() => {
        if (rafIdRef.current !== null) {
            cancelAnimationFrame(rafIdRef.current);
            rafIdRef.current = null;
        }
    }, []);

    const stopCamera = useCallback(() => {
        cameraRequestIdRef.current += 1;
        cancelScanLoop();
        streamRef.current?.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }
        zxingSessionRef.current = null;
        setCameraActive(false);
        setActiveCameraName("");
    }, [cancelScanLoop]);

    const clearImagePreview = useCallback(() => {
        if (previewUrlRef.current) {
            URL.revokeObjectURL(previewUrlRef.current);
            previewUrlRef.current = null;
        }
        setPreviewUrl(null);
        setPreviewMeta(null);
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
            stopCamera();
            clearImagePreview();
        };
    }, [stopCamera, clearImagePreview]);

    const recordHit = useCallback(
        (hit: QrDecodeHit, source: ScanSourceKind) => {
            const record: QrResultRecord = {
                ...hit,
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                source,
                scannedAt: new Date().toLocaleTimeString(),
            };
            setResult(record);
            setNoQrFound(false);
            setError(null);

            if (keepSessionHistory) {
                setSessionHistory((prev) => [record, ...prev].slice(0, MAX_SESSION_HISTORY));
            }
        },
        [keepSessionHistory],
    );

    const decodeImageFile = useCallback(
        async (file: File, source: "upload" | "paste") => {
            setError(null);
            setNoQrFound(false);

            const check = validateQrImageFile(file);
            if (!check.valid) {
                setResult(null);
                setError(check.error ?? "Invalid QR image file.");
                return;
            }

            if (cameraActive) {
                stopCamera();
            }
            setActiveTab("image");

            const reqId = imageRequestIdRef.current + 1;
            imageRequestIdRef.current = reqId;
            setIsDecoding(true);
            clearImagePreview();

            const objectUrl = URL.createObjectURL(file);
            previewUrlRef.current = objectUrl;
            setPreviewUrl(objectUrl);

            try {
                const img = await loadImageElement(objectUrl);
                if (imageRequestIdRef.current !== reqId) return;

                const { canvas, imageData, width, height } = drawBoundedImageToCanvas(img);
                setPreviewMeta({
                    name: file.name || (source === "paste" ? "Pasted image" : "Uploaded image"),
                    width,
                    height,
                });

                const support = await detectNativeQrSupport();
                if (imageRequestIdRef.current !== reqId) return;

                let hit: QrDecodeHit | null = null;
                if (support.available) {
                    try {
                        hit = await decodeQrWithNative(canvas);
                    } catch {
                        hit = null;
                    }
                }

                if (!hit) {
                    hit = await decodeQrRgbaWithZxing(imageData.data, width, height, {
                        tryInverted: true,
                    });
                }

                if (imageRequestIdRef.current !== reqId) return;

                if (hit) {
                    recordHit(hit, source);
                } else {
                    setResult(null);
                    setNoQrFound(true);
                }
            } catch (err) {
                if (imageRequestIdRef.current !== reqId) return;
                setResult(null);
                setNoQrFound(false);
                setError(
                    err instanceof Error
                        ? err.message
                        : "Unable to read the image file. Try another PNG, JPEG, WebP, or SVG image.",
                );
            } finally {
                if (imageRequestIdRef.current === reqId) {
                    setIsDecoding(false);
                }
            }
        },
        [cameraActive, stopCamera, clearImagePreview, recordHit],
    );

    useEffect(() => {
        const handlePaste = (event: ClipboardEvent) => {
            const items = event.clipboardData?.items;
            const files = event.clipboardData?.files;
            let imageFile: File | null = null;

            if (items) {
                for (let i = 0; i < items.length; i++) {
                    const item = items[i];
                    if (item.kind === "file" && item.type.startsWith("image/")) {
                        imageFile = item.getAsFile();
                        if (imageFile) break;
                    }
                }
            }
            if (!imageFile && files && files.length > 0) {
                imageFile = files[0];
            }
            if (!imageFile) return;

            event.preventDefault();
            void decodeImageFile(imageFile, "paste");
        };

        window.addEventListener("paste", handlePaste);
        return () => window.removeEventListener("paste", handlePaste);
    }, [decodeImageFile]);

    const startCamera = useCallback(
        async (overrideCameraId?: string) => {
            setError(null);
            setNoQrFound(false);

            if (typeof window !== "undefined" && !window.isSecureContext) {
                setError(
                    "Live camera access requires a secure HTTPS connection (or localhost). Use image upload or clipboard paste on plain HTTP.",
                );
                return;
            }

            if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
                setError(describeMediaError({ name: "NotSupportedError" }, "camera").description);
                return;
            }

            stopCamera();
            const reqId = cameraRequestIdRef.current + 1;
            cameraRequestIdRef.current = reqId;
            const devId = overrideCameraId ?? selectedCameraId;

            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: buildVideoTrackConstraints({
                        deviceId: devId === "default" ? undefined : devId,
                        preset: "720p",
                        facingMode: devId === "default" ? "environment" : undefined,
                    }),
                    audio: false,
                });

                if (cameraRequestIdRef.current !== reqId) {
                    stream.getTracks().forEach((track) => track.stop());
                    return;
                }

                streamRef.current = stream;
                const track = stream.getVideoTracks()[0];
                if (!track) {
                    throw new Error("No video track was returned by the camera.");
                }
                const settings = track.getSettings();
                setActiveCameraName(track.label || "Camera");
                if (settings.deviceId) setSelectedCameraId(settings.deviceId);
                setCameraActive(true);
                void refreshDevices();

                const video = videoRef.current;
                if (video) {
                    video.srcObject = stream;
                    await video.play().catch(() => undefined);
                }

                const support = await detectNativeQrSupport();
                if (cameraRequestIdRef.current !== reqId) return;

                let nativeDetector: InstanceType<NativeBarcodeDetectorConstructor> | null = null;
                if (support.available) {
                    const ctor = (
                        globalThis as unknown as { BarcodeDetector?: NativeBarcodeDetectorConstructor }
                    ).BarcodeDetector;
                    if (typeof ctor === "function") {
                        nativeDetector = new ctor({ formats: ["qr_code"] });
                    }
                }

                if (!nativeDetector) {
                    zxingSessionRef.current = await createZxingQrDecoder();
                    if (cameraRequestIdRef.current !== reqId) return;
                }

                if (!cameraCanvasRef.current) {
                    cameraCanvasRef.current = document.createElement("canvas");
                }

                const scanTick = async () => {
                    if (cameraRequestIdRef.current !== reqId) return;
                    const vid = videoRef.current;
                    if (vid && vid.readyState >= 2 && vid.videoWidth > 0 && vid.videoHeight > 0) {
                        const now = performance.now();
                        if (now - lastCameraAttemptAtRef.current >= CAMERA_SCAN_INTERVAL_MS) {
                            lastCameraAttemptAtRef.current = now;
                            let hit: QrDecodeHit | null = null;

                            if (nativeDetector) {
                                try {
                                    const detections = await nativeDetector.detect(vid);
                                    for (const det of detections) {
                                        if (typeof det.rawValue === "string" && det.rawValue.length > 0) {
                                            hit = buildQrHit(det.rawValue, "barcode-detector");
                                            break;
                                        }
                                    }
                                } catch {
                                    hit = null;
                                }
                            } else if (zxingSessionRef.current && cameraCanvasRef.current) {
                                const canvas = cameraCanvasRef.current;
                                const scale = Math.min(1, 900 / Math.max(vid.videoWidth, vid.videoHeight));
                                const cw = Math.max(1, Math.round(vid.videoWidth * scale));
                                const ch = Math.max(1, Math.round(vid.videoHeight * scale));
                                if (canvas.width !== cw || canvas.height !== ch) {
                                    canvas.width = cw;
                                    canvas.height = ch;
                                }
                                const ctx = canvas.getContext("2d", { willReadFrequently: true });
                                if (ctx) {
                                    ctx.drawImage(vid, 0, 0, cw, ch);
                                    const imgData = ctx.getImageData(0, 0, cw, ch);
                                    hit = zxingSessionRef.current.decodeRgba(imgData.data, cw, ch, {
                                        tryInverted: false,
                                    });
                                }
                            }

                            if (cameraRequestIdRef.current !== reqId) return;

                            if (hit) {
                                recordHit(hit, "camera");
                                if (autoStopOnMatch) {
                                    stopCamera();
                                    return;
                                }
                            }
                        }
                    }

                    if (cameraRequestIdRef.current === reqId) {
                        rafIdRef.current = requestAnimationFrame(() => {
                            void scanTick();
                        });
                    }
                };

                rafIdRef.current = requestAnimationFrame(() => {
                    void scanTick();
                });
            } catch (err) {
                if (cameraRequestIdRef.current !== reqId) return;
                stopCamera();
                setError(describeMediaError(err, "camera").description);
            }
        },
        [selectedCameraId, stopCamera, refreshDevices, recordHit, autoStopOnMatch],
    );

    const handleReset = () => {
        imageRequestIdRef.current += 1;
        stopCamera();
        clearImagePreview();
        setIsDecoding(false);
        setNoQrFound(false);
        setError(null);
        setResult(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const copyText = async (value: string, key: string) => {
        try {
            await navigator.clipboard.writeText(value);
            setCopiedKey(key);
            window.setTimeout(() => {
                setCopiedKey((cur) => (cur === key ? null : cur));
            }, 1500);
        } catch {
            setError("Clipboard access was blocked. Select the decoded text and copy it manually.");
        }
    };

    const engineLabel = nativeSupport?.available
        ? "Browser BarcodeDetector"
        : "ZXing QR Web Decoder (Local)";

    return (
        <ToolFrame name={TOOL_NAME} description={TOOL_DESCRIPTION}>
            <div className="w-full min-w-0 space-y-5 sm:space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-muted/30 px-3 py-2 text-xs">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                        <ShieldCheck
                            className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                            aria-hidden
                        />
                        <span>100% client-side — QR images and frames stay on this device</span>
                    </div>
                    <Badge variant="outline" className="text-[11px]">
                        {engineLabel}
                    </Badge>
                </div>

                <Tabs
                    value={activeTab}
                    onValueChange={(val) => {
                        const nextTab = val as InputSourceTab;
                        setActiveTab(nextTab);
                        if (nextTab !== "camera" && cameraActive) {
                            stopCamera();
                        }
                    }}
                >
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="image" className="gap-1.5 text-xs sm:text-sm">
                            <ImageUp className="size-3.5" aria-hidden />
                            Upload / Paste
                        </TabsTrigger>
                        <TabsTrigger value="camera" className="gap-1.5 text-xs sm:text-sm">
                            <Camera className="size-3.5" aria-hidden />
                            Live Camera
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="image" className="mt-4 space-y-4">
                        <input
                            ref={fileInputRef}
                            id="qr-file-input"
                            type="file"
                            accept="image/png,image/jpeg,image/webp,image/svg+xml,.png,.jpg,.jpeg,.webp,.svg"
                            className="sr-only"
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) void decodeImageFile(file, "upload");
                            }}
                        />

                        <div
                            onDragOver={(e) => {
                                e.preventDefault();
                                setIsDragging(true);
                            }}
                            onDragLeave={() => setIsDragging(false)}
                            onDrop={(e) => {
                                e.preventDefault();
                                setIsDragging(false);
                                const file = e.dataTransfer.files?.[0];
                                if (file) void decodeImageFile(file, "upload");
                            }}
                            className={`flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-5 text-center transition-colors sm:p-7 ${
                                isDragging
                                    ? "border-primary bg-primary/5"
                                    : "border-muted-foreground/25 bg-muted/20 hover:border-muted-foreground/40"
                            }`}
                        >
                            <div className="flex size-11 items-center justify-center rounded-full bg-background shadow-xs">
                                <QrCode className="size-5 text-primary" aria-hidden />
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm font-medium">
                                    Drop a QR code image, browse files, or press Ctrl+V to paste
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    Supports PNG, JPEG, WebP, and SVG images up to 20 MB (standard or inverted colors)
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center justify-center gap-2">
                                <Button
                                    type="button"
                                    size="sm"
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    <ImageUp className="mr-1.5 size-3.5" aria-hidden />
                                    Choose Image
                                </Button>
                                {(previewUrl || result || noQrFound || error) && (
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        onClick={handleReset}
                                    >
                                        <RotateCcw className="mr-1.5 size-3.5" aria-hidden />
                                        Scan Again
                                    </Button>
                                )}
                            </div>
                        </div>

                        {previewUrl && (
                            <div className="space-y-2 rounded-xl border bg-muted/20 p-3">
                                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                                    <span className="truncate font-medium text-foreground">
                                        {previewMeta?.name ?? "Image preview"}
                                    </span>
                                    {previewMeta && (
                                        <span>
                                            {previewMeta.width} × {previewMeta.height} px
                                        </span>
                                    )}
                                </div>
                                <div className="flex max-h-60 items-center justify-center overflow-hidden rounded-lg border bg-background p-2">
                                    {/* Local object URL preview; never uploaded */}
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={previewUrl}
                                        alt="Uploaded QR code preview"
                                        className="max-h-56 w-auto max-w-full object-contain"
                                    />
                                </div>
                            </div>
                        )}
                    </TabsContent>

                    <TabsContent value="camera" className="mt-4 space-y-4">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                            <div className="min-w-0 flex-1 space-y-1.5">
                                <Label htmlFor="qr-camera-select">Camera Source</Label>
                                <Select
                                    value={selectedCameraId}
                                    onValueChange={(val) => {
                                        setSelectedCameraId(val);
                                        if (cameraActive) {
                                            void startCamera(val);
                                        }
                                    }}
                                >
                                    <SelectTrigger
                                        id="qr-camera-select"
                                        aria-label="Camera source"
                                        className="w-full"
                                    >
                                        <SelectValue placeholder="Default camera (rear preferred)" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="default">
                                            Default camera (rear preferred)
                                        </SelectItem>
                                        {inventory.cameras.map((cam) => (
                                            <SelectItem
                                                key={cam.deviceId || cam.index}
                                                value={cam.deviceId || `cam-${cam.index}`}
                                            >
                                                {cam.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                                {!cameraActive ? (
                                    <Button
                                        type="button"
                                        size="sm"
                                        onClick={() => void startCamera()}
                                    >
                                        <Camera className="mr-1.5 size-3.5" aria-hidden />
                                        Start Camera
                                    </Button>
                                ) : (
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="destructive"
                                        onClick={stopCamera}
                                    >
                                        <CameraOff className="mr-1.5 size-3.5" aria-hidden />
                                        Stop Camera
                                    </Button>
                                )}
                            </div>
                        </div>

                        <label
                            htmlFor="qr-auto-stop"
                            className="flex cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs sm:text-sm"
                        >
                            <span className="font-medium">
                                Stop camera automatically when a QR code is detected
                            </span>
                            <Switch
                                id="qr-auto-stop"
                                checked={autoStopOnMatch}
                                onCheckedChange={setAutoStopOnMatch}
                            />
                        </label>

                        <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl border bg-zinc-950 text-zinc-200">
                            <video
                                ref={videoRef}
                                playsInline
                                muted
                                className={`h-full w-full object-cover ${cameraActive ? "block" : "hidden"}`}
                            />
                            {cameraActive && (
                                <>
                                    <div
                                        aria-hidden
                                        className="pointer-events-none absolute top-1/2 left-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-xl border-2 border-emerald-400/75 shadow-[0_0_0_9999px_rgba(0,0,0,0.3)] sm:size-48"
                                    />
                                    <Badge
                                        variant="secondary"
                                        className="absolute top-3 left-3 gap-1.5 bg-zinc-900/85 text-xs text-zinc-100"
                                    >
                                        <span className="size-2 animate-pulse rounded-full bg-emerald-400" />
                                        Scanning{activeCameraName ? ` · ${activeCameraName}` : ""}
                                    </Badge>
                                </>
                            )}
                            {!cameraActive && (
                                <div className="flex flex-col items-center gap-2 p-6 text-center">
                                    <Camera className="size-8 text-zinc-400" aria-hidden />
                                    <p className="text-xs text-zinc-400 sm:text-sm">
                                        Click Start Camera to scan a QR code in real time.
                                    </p>
                                </div>
                            )}
                        </div>
                    </TabsContent>
                </Tabs>

                {isDecoding && (
                    <div
                        role="status"
                        aria-live="polite"
                        className="flex items-center gap-2 rounded-lg border bg-muted/40 px-3.5 py-2.5 text-xs text-muted-foreground sm:text-sm"
                    >
                        <QrCode className="size-4 animate-pulse text-primary" aria-hidden />
                        Decoding QR code locally…
                    </div>
                )}

                {error && (
                    <div
                        role="alert"
                        className="flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-3.5 py-3 text-xs text-destructive sm:text-sm"
                    >
                        <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
                        <span>{error}</span>
                    </div>
                )}

                {noQrFound && !error && !isDecoding && (
                    <div
                        role="status"
                        aria-live="polite"
                        className="flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3.5 py-3 text-xs text-amber-800 dark:text-amber-300 sm:text-sm"
                    >
                        <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
                        <div className="space-y-1">
                            <p className="font-medium">No QR code found in this image.</p>
                            <p className="text-muted-foreground">
                                Ensure the three corner finder squares and white margin (quiet zone) are sharp, evenly lit, and not cropped off.
                            </p>
                        </div>
                    </div>
                )}

                {result ? (
                    <div
                        data-testid="qr-scan-result"
                        aria-live="polite"
                        className="space-y-3 rounded-xl border bg-muted/30 p-3.5 sm:p-4"
                    >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                                <Badge variant="default" className="text-xs">
                                    {result.payload.kindLabel}
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                    {result.engine === "barcode-detector"
                                        ? "BarcodeDetector"
                                        : "ZXing"}
                                </Badge>
                                <Badge variant="secondary" className="text-xs capitalize">
                                    {result.source} · {result.scannedAt}
                                </Badge>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                {result.payload.safeUrl && (
                                    <Button asChild size="sm" variant="default">
                                        <a
                                            href={result.payload.safeUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <ExternalLink className="mr-1.5 size-3.5" aria-hidden />
                                            Open Link
                                        </a>
                                    </Button>
                                )}
                                <Button
                                    type="button"
                                    size="sm"
                                    variant={result.payload.safeUrl ? "outline" : "default"}
                                    onClick={() => void copyText(result.rawValue, "primary")}
                                >
                                    {copiedKey === "primary" ? (
                                        <Check className="mr-1.5 size-3.5" aria-hidden />
                                    ) : (
                                        <Copy className="mr-1.5 size-3.5" aria-hidden />
                                    )}
                                    {copiedKey === "primary" ? "Copied" : "Copy"}
                                </Button>
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    onClick={handleReset}
                                >
                                    <RotateCcw className="mr-1.5 size-3.5" aria-hidden />
                                    Reset
                                </Button>
                            </div>
                        </div>

                        <p
                            data-testid="decoded-qr-value"
                            className="break-all rounded-lg border bg-background px-3 py-3 font-mono text-sm leading-relaxed select-all sm:text-base"
                        >
                            {result.rawValue}
                        </p>

                        {result.payload.fields.length > 0 && (
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                {result.payload.fields.map((field) => {
                                    const fieldKey = `field-${field.label}`;
                                    return (
                                        <div
                                            key={field.label}
                                            className="flex items-center justify-between gap-2 rounded-lg border bg-background px-3 py-2"
                                        >
                                            <div className="min-w-0 flex-1">
                                                <p className="text-[11px] font-medium text-muted-foreground">
                                                    {field.label}
                                                </p>
                                                <p className="truncate font-mono text-xs sm:text-sm">
                                                    {field.value}
                                                </p>
                                            </div>
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="ghost"
                                                className="h-7 shrink-0 px-2 text-xs"
                                                aria-label={`Copy ${field.label}`}
                                                onClick={() => void copyText(field.value, fieldKey)}
                                            >
                                                {copiedKey === fieldKey ? (
                                                    <Check className="size-3" aria-hidden />
                                                ) : (
                                                    <Copy className="size-3" aria-hidden />
                                                )}
                                            </Button>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                ) : (
                    !noQrFound &&
                    !error &&
                    !isDecoding && (
                        <div className="rounded-xl border border-dashed px-4 py-4 text-center text-xs text-muted-foreground">
                            No QR code scanned yet. Upload a PNG/JPEG/WebP/SVG image, press Ctrl+V to paste a screenshot, or start your camera.
                        </div>
                    )
                )}

                <div className="space-y-3 border-t pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <label
                            htmlFor="qr-session-history"
                            className="flex cursor-pointer items-center gap-2 text-xs sm:text-sm"
                        >
                            <Switch
                                id="qr-session-history"
                                checked={keepSessionHistory}
                                onCheckedChange={setKeepSessionHistory}
                            />
                            <span className="flex items-center gap-1.5 font-medium">
                                <History className="size-3.5 text-muted-foreground" aria-hidden />
                                Keep session history (in-memory only)
                            </span>
                        </label>
                        {sessionHistory.length > 0 && (
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                className="h-7 gap-1 px-2 text-xs text-muted-foreground"
                                onClick={() => setSessionHistory([])}
                            >
                                <Trash2 className="size-3" aria-hidden />
                                Clear history
                            </Button>
                        )}
                    </div>

                    {sessionHistory.length > 0 && (
                        <div className="space-y-1.5">
                            {sessionHistory.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center justify-between gap-2 rounded-lg border bg-muted/20 px-3 py-2"
                                >
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate font-mono text-xs font-medium sm:text-sm">
                                            {item.rawValue}
                                        </p>
                                        <p className="text-[11px] text-muted-foreground">
                                            {item.payload.kindLabel} · {item.source} · {item.scannedAt}
                                        </p>
                                    </div>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        className="h-7 shrink-0 px-2 text-xs"
                                        aria-label={`Copy ${item.rawValue}`}
                                        onClick={() => void copyText(item.rawValue, item.id)}
                                    >
                                        {copiedKey === item.id ? (
                                            <Check className="size-3" aria-hidden />
                                        ) : (
                                            <Copy className="size-3" aria-hidden />
                                        )}
                                    </Button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </ToolFrame>
    );
}
