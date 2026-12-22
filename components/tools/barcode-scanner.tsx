"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
    AlertCircle,
    Camera,
    CameraOff,
    Check,
    CheckCircle2,
    ClipboardPaste,
    Copy,
    History,
    ImageUp,
    RotateCcw,
    ScanBarcode,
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
    BARCODE_FORMAT_INFO,
    SCAN_BARCODE_FORMATS,
    buildBarcodeHit,
    decodeRgbaWithZxing,
    detectNativeBarcodeSupport,
    normalizeBarcodeFormat,
    validateScanImageFile,
    createZxingDecoder,
    type BarcodeDecodeHit,
    type BarcodeDetectorConstructorLike,
    type NativeBarcodeSupport,
    type ScanBarcodeFormatId,
    type ZxingSessionDecoder,
} from "@/lib/barcode-scanner";
import {
    buildVideoTrackConstraints,
    describeMediaError,
    normalizeMediaDevices,
    type NormalizedDeviceInventory,
} from "@/lib/media-devices";

const TOOL_NAME = "Barcode Scanner";
const TOOL_DESCRIPTION =
    "Scan 1D barcodes (EAN-13, EAN-8, UPC-A, UPC-E, Code 128, Code 39, ITF, and Codabar) from your camera, uploaded images, or clipboard paste. Everything stays in your browser.";

const MAX_CANVAS_EDGE = 2000;
const CAMERA_SCAN_INTERVAL_MS = 120;
const MAX_SESSION_HISTORY = 25;

type InputSourceTab = "image" | "camera";
type ScanSourceKind = "upload" | "paste" | "camera";

interface ScanResultRecord extends BarcodeDecodeHit {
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
        img.onerror = () => reject(new Error("Could not decode image file. Make sure it is a valid PNG, JPEG, or WebP."));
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
        throw new Error("Browser 2D canvas is unavailable for image decoding.");
    }
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);
    const imageData = ctx.getImageData(0, 0, width, height);
    return { canvas, imageData, width, height };
}

async function decodeCanvasWithNative(
    source: ImageBitmapSource,
    enabledFormats: readonly ScanBarcodeFormatId[],
): Promise<BarcodeDecodeHit | null> {
    const ctor = (
        globalThis as unknown as { BarcodeDetector?: BarcodeDetectorConstructorLike }
    ).BarcodeDetector;
    if (typeof ctor !== "function") return null;

    const detector = new ctor({ formats: [...enabledFormats] });
    const detections = await detector.detect(source);
    for (const det of detections) {
        const formatId = normalizeBarcodeFormat(det.format);
        const raw = det.rawValue?.trim();
        if (formatId && raw && enabledFormats.includes(formatId)) {
            return buildBarcodeHit(raw, formatId, "barcode-detector");
        }
    }
    return null;
}

export function BarcodeScannerPage() {
    const [activeTab, setActiveTab] = useState<InputSourceTab>("image");
    const [enabledFormats, setEnabledFormats] = useState<ScanBarcodeFormatId[]>([...SCAN_BARCODE_FORMATS]);
    const [nativeSupport, setNativeSupport] = useState<NativeBarcodeSupport | null>(null);

    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [previewMeta, setPreviewMeta] = useState<{ name: string; width: number; height: number } | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isDecoding, setIsDecoding] = useState(false);
    const [noBarcodeFound, setNoBarcodeFound] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [result, setResult] = useState<ScanResultRecord | null>(null);
    const [copiedValue, setCopiedValue] = useState<string | null>(null);
    const [keepSessionHistory, setKeepSessionHistory] = useState(false);
    const [sessionHistory, setSessionHistory] = useState<ScanResultRecord[]>([]);

    // Camera state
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
    const zxingSessionRef = useRef<ZxingSessionDecoder | null>(null);
    const previewUrlRef = useRef<string | null>(null);
    const cameraRequestIdRef = useRef(0);
    const imageRequestIdRef = useRef(0);
    const lastCameraAttemptAtRef = useRef(0);

    useEffect(() => {
        previewUrlRef.current = previewUrl;
    }, [previewUrl]);

    useEffect(() => {
        let cancelled = false;
        void detectNativeBarcodeSupport(enabledFormats).then((support) => {
            if (!cancelled) setNativeSupport(support);
        });
        return () => {
            cancelled = true;
        };
    }, [enabledFormats]);

    const refreshDevices = useCallback(async () => {
        if (typeof navigator === "undefined" || !navigator.mediaDevices?.enumerateDevices) return;
        try {
            const list = await navigator.mediaDevices.enumerateDevices();
            setInventory(normalizeMediaDevices(list));
        } catch {
            // Ignore pre-permission device enumeration rejections.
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

    const recordDecodedHit = useCallback(
        (hit: BarcodeDecodeHit, source: ScanSourceKind) => {
            const record: ScanResultRecord = {
                ...hit,
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                source,
                scannedAt: new Date().toLocaleTimeString(),
            };
            setResult(record);
            setNoBarcodeFound(false);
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
            setNoBarcodeFound(false);

            const check = validateScanImageFile(file);
            if (!check.valid) {
                setResult(null);
                setError(check.error ?? "Invalid image file.");
                return;
            }

            if (enabledFormats.length === 0) {
                setError("Select at least one barcode format before scanning.");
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

                const support = await detectNativeBarcodeSupport(enabledFormats);
                if (imageRequestIdRef.current !== reqId) return;

                let hit: BarcodeDecodeHit | null = null;
                if (support.available && support.supportedFormats.length > 0) {
                    try {
                        hit = await decodeCanvasWithNative(canvas, support.supportedFormats);
                    } catch {
                        hit = null;
                    }
                }

                if (!hit) {
                    hit = await decodeRgbaWithZxing(imageData.data, width, height, enabledFormats, {
                        tryRotated: true,
                    });
                }

                if (imageRequestIdRef.current !== reqId) return;

                if (hit) {
                    recordDecodedHit(hit, source);
                } else {
                    setResult(null);
                    setNoBarcodeFound(true);
                }
            } catch (err) {
                if (imageRequestIdRef.current !== reqId) return;
                setResult(null);
                setNoBarcodeFound(false);
                setError(
                    err instanceof Error
                        ? err.message
                        : "Unable to read the image file. Try another PNG, JPEG, or WebP barcode image.",
                );
            } finally {
                if (imageRequestIdRef.current === reqId) {
                    setIsDecoding(false);
                }
            }
        },
        [enabledFormats, cameraActive, stopCamera, clearImagePreview, recordDecodedHit],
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
            setNoBarcodeFound(false);

            if (enabledFormats.length === 0) {
                setError("Select at least one barcode format before starting the camera.");
                return;
            }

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

                const support = await detectNativeBarcodeSupport(enabledFormats);
                if (cameraRequestIdRef.current !== reqId) return;

                let nativeDetector: InstanceType<BarcodeDetectorConstructorLike> | null = null;
                if (support.available && support.supportsAllRequested) {
                    const ctor = (
                        globalThis as unknown as { BarcodeDetector?: BarcodeDetectorConstructorLike }
                    ).BarcodeDetector;
                    if (typeof ctor === "function") {
                        nativeDetector = new ctor({ formats: [...enabledFormats] });
                    }
                }

                if (!nativeDetector) {
                    zxingSessionRef.current = await createZxingDecoder(enabledFormats);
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
                            let hit: BarcodeDecodeHit | null = null;

                            if (nativeDetector) {
                                try {
                                    const detections = await nativeDetector.detect(vid);
                                    for (const det of detections) {
                                        const fmt = normalizeBarcodeFormat(det.format);
                                        const raw = det.rawValue?.trim();
                                        if (fmt && raw && enabledFormats.includes(fmt)) {
                                            hit = buildBarcodeHit(raw, fmt, "barcode-detector");
                                            break;
                                        }
                                    }
                                } catch {
                                    hit = null;
                                }
                            } else if (zxingSessionRef.current && cameraCanvasRef.current) {
                                const canvas = cameraCanvasRef.current;
                                const scale = Math.min(1, 960 / Math.max(vid.videoWidth, vid.videoHeight));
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
                                        tryRotated: false,
                                    });
                                }
                            }

                            if (cameraRequestIdRef.current !== reqId) return;

                            if (hit) {
                                recordDecodedHit(hit, "camera");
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
        [
            enabledFormats,
            selectedCameraId,
            stopCamera,
            refreshDevices,
            recordDecodedHit,
            autoStopOnMatch,
        ],
    );

    const handleReset = () => {
        imageRequestIdRef.current += 1;
        stopCamera();
        clearImagePreview();
        setIsDecoding(false);
        setNoBarcodeFound(false);
        setError(null);
        setResult(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const toggleFormat = (fmt: ScanBarcodeFormatId) => {
        setEnabledFormats((prev) => {
            if (prev.includes(fmt)) {
                if (prev.length === 1) return prev;
                return prev.filter((item) => item !== fmt);
            }
            return [...prev, fmt];
        });
    };

    const copyText = async (value: string, key: string) => {
        try {
            await navigator.clipboard.writeText(value);
            setCopiedValue(key);
            window.setTimeout(() => {
                setCopiedValue((cur) => (cur === key ? null : cur));
            }, 1500);
        } catch {
            setError("Clipboard access was blocked. Select the decoded value and copy it manually.");
        }
    };

    const engineLabel = nativeSupport?.supportsAllRequested
        ? "Browser BarcodeDetector (Hardware)"
        : nativeSupport?.available
          ? "Hybrid (BarcodeDetector + ZXing fallback)"
          : "ZXing Web Decoder (Local)";

    return (
        <ToolFrame name={TOOL_NAME} description={TOOL_DESCRIPTION}>
            <div className="w-full min-w-0 space-y-5 sm:space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-muted/30 px-3 py-2 text-xs">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                        <ShieldCheck
                            className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                            aria-hidden
                        />
                        <span>100% client-side — frames and images stay on this device</span>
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
                            id="barcode-file-input"
                            type="file"
                            accept="image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp"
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
                                <ScanBarcode className="size-5 text-primary" aria-hidden />
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm font-medium">
                                    Drop a barcode image, browse files, or press Ctrl+V to paste
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    Supports PNG, JPEG, and WebP images up to 20 MB (horizontal or rotated 90°)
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
                                {(previewUrl || result || noBarcodeFound || error) && (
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
                                    {/* Local object URL preview; never leaves the browser */}
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={previewUrl}
                                        alt="Uploaded barcode preview"
                                        className="max-h-56 w-auto max-w-full object-contain"
                                    />
                                </div>
                            </div>
                        )}
                    </TabsContent>

                    <TabsContent value="camera" className="mt-4 space-y-4">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                            <div className="min-w-0 flex-1 space-y-1.5">
                                <Label htmlFor="barcode-camera-select">Camera Source</Label>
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
                                        id="barcode-camera-select"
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
                            htmlFor="barcode-auto-stop"
                            className="flex cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs sm:text-sm"
                        >
                            <span className="font-medium">
                                Stop camera automatically when a barcode is detected
                            </span>
                            <Switch
                                id="barcode-auto-stop"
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
                                        className="pointer-events-none absolute inset-x-8 top-1/2 h-24 -translate-y-1/2 rounded-lg border-2 border-emerald-400/70 shadow-[0_0_0_9999px_rgba(0,0,0,0.28)] sm:inset-x-16"
                                    >
                                        <div className="absolute inset-x-3 top-1/2 h-0.5 -translate-y-1/2 bg-emerald-400/80" />
                                    </div>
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
                                        Click Start Camera to scan a 1D barcode in real time.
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
                        <ScanBarcode className="size-4 animate-pulse text-primary" aria-hidden />
                        Decoding barcode locally…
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

                {noBarcodeFound && !error && !isDecoding && (
                    <div
                        role="status"
                        aria-live="polite"
                        className="flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3.5 py-3 text-xs text-amber-800 dark:text-amber-300 sm:text-sm"
                    >
                        <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
                        <div className="space-y-1">
                            <p className="font-medium">No 1D barcode found in this image.</p>
                            <p className="text-muted-foreground">
                                Make sure the bars and quiet zones are sharp, well-lit, and unobstructed, and verify the symbology below is enabled.
                            </p>
                        </div>
                    </div>
                )}

                {result ? (
                    <div
                        data-testid="barcode-scan-result"
                        aria-live="polite"
                        className="space-y-3 rounded-xl border bg-muted/30 p-3.5 sm:p-4"
                    >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                                <Badge variant="default" className="text-xs">
                                    {result.formatLabel}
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
                                <Button
                                    type="button"
                                    size="sm"
                                    onClick={() => void copyText(result.rawValue, "primary")}
                                >
                                    {copiedValue === "primary" ? (
                                        <Check className="mr-1.5 size-3.5" aria-hidden />
                                    ) : (
                                        <Copy className="mr-1.5 size-3.5" aria-hidden />
                                    )}
                                    {copiedValue === "primary" ? "Copied" : "Copy"}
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
                            data-testid="decoded-barcode-value"
                            className="break-all rounded-lg border bg-background px-3 py-3 font-mono text-lg font-semibold tracking-wide select-all sm:text-xl"
                        >
                            {result.rawValue}
                        </p>

                        <div
                            className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-xs ${
                                result.checkDigit.applicable && result.checkDigit.valid === true
                                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300"
                                    : result.checkDigit.applicable && result.checkDigit.valid === false
                                      ? "border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300"
                                      : "bg-background text-muted-foreground"
                            }`}
                        >
                            {result.checkDigit.applicable && result.checkDigit.valid ? (
                                <CheckCircle2 className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                            ) : (
                                <ClipboardPaste className="mt-0.5 size-3.5 shrink-0 opacity-70" aria-hidden />
                            )}
                            <span>{result.checkDigit.summary}</span>
                        </div>
                    </div>
                ) : (
                    !noBarcodeFound &&
                    !error &&
                    !isDecoding && (
                        <div className="rounded-xl border border-dashed px-4 py-4 text-center text-xs text-muted-foreground">
                            No barcode scanned yet. Upload a PNG/JPEG/WebP image, press Ctrl+V to paste a screenshot, or start your camera.
                        </div>
                    )
                )}

                <div className="space-y-2 border-t pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <Label className="text-xs font-medium text-muted-foreground">
                            Supported 1D Formats ({enabledFormats.length} of {SCAN_BARCODE_FORMATS.length} active)
                        </Label>
                        {enabledFormats.length < SCAN_BARCODE_FORMATS.length && (
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                className="h-6 px-2 text-xs"
                                onClick={() => setEnabledFormats([...SCAN_BARCODE_FORMATS])}
                            >
                                Enable all
                            </Button>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-2 min-[460px]:grid-cols-4">
                        {SCAN_BARCODE_FORMATS.map((fmt) => {
                            const meta = BARCODE_FORMAT_INFO[fmt];
                            const active = enabledFormats.includes(fmt);
                            return (
                                <Button
                                    key={fmt}
                                    type="button"
                                    size="sm"
                                    variant={active ? "secondary" : "outline"}
                                    aria-pressed={active}
                                    title={meta.description}
                                    className="h-auto flex-col items-start gap-0.5 px-2.5 py-2 text-left"
                                    onClick={() => toggleFormat(fmt)}
                                >
                                    <span className="text-xs font-semibold">{meta.label}</span>
                                    <span className="w-full truncate text-[10px] font-normal text-muted-foreground">
                                        {meta.categoryLabel}
                                    </span>
                                </Button>
                            );
                        })}
                    </div>
                </div>

                <div className="space-y-3 border-t pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <label
                            htmlFor="barcode-session-history"
                            className="flex cursor-pointer items-center gap-2 text-xs sm:text-sm"
                        >
                            <Switch
                                id="barcode-session-history"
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
                                            {item.formatLabel} · {item.source} · {item.scannedAt}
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
                                        {copiedValue === item.id ? (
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
