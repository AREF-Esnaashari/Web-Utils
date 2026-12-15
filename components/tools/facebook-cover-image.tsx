"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, Download, Eye, EyeOff, RotateCcw, Trash2 } from "lucide-react";
import { FileDropZone } from "@/components/shared/file-drop-zone";
import { downloadBytes } from "@/components/offline/download";
import { ToolFrame } from "@/components/tools/_frame";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { IMAGE_SIZE_WARN_BYTES } from "@/lib/files";
import { canvasToCoverBytes, renderFacebookCoverToContext, type CoverImageSource } from "@/lib/facebook-cover-canvas";
import {
    COVER_THEME_PRESETS,
    DEFAULT_FACEBOOK_COVER_OPTIONS,
    FACEBOOK_COVER_PRESETS,
    MAX_SUBTITLE_LENGTH,
    MAX_TITLE_LENGTH,
    buildCoverFilename,
    computeSafeZone,
    isValidHexColor,
    resolveCoverDimensions,
    validateFacebookCoverImageFile,
    type CoverThemePreset,
    type FacebookCoverBackgroundType,
    type FacebookCoverFit,
    type FacebookCoverFormat,
    type FacebookCoverOptions,
    type FacebookCoverPresetId,
    type FacebookCoverTextAlign,
} from "@/lib/facebook-cover-image";

interface LoadedSource {
    fileName: string;
    width: number;
    height: number;
    bitmap: ImageBitmap;
}

const FIT_LABELS: Record<FacebookCoverFit, string> = {
    cover: "Fill frame (Cover)",
    contain: "Fit whole image (Contain)",
    "contain-blur": "Fit with blurred backdrop",
};

const FORMAT_LABELS: Record<FacebookCoverFormat, string> = {
    png: "PNG (lossless)",
    jpeg: "JPEG (smaller photo file)",
    webp: "WebP (modern compact)",
};

export function FacebookCoverImagePage() {
    const [options, setOptions] = useState<FacebookCoverOptions>(DEFAULT_FACEBOOK_COVER_OPTIONS);
    const [source, setSource] = useState<LoadedSource | null>(null);
    const [showGuides, setShowGuides] = useState(true);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [status, setStatus] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    const canvasRef = useRef<HTMLCanvasElement>(null);
    const sourceRef = useRef<LoadedSource | null>(null);
    const dragRef = useRef<{
        pointerId: number;
        startX: number;
        startY: number;
        startOffsetX: number;
        startOffsetY: number;
    } | null>(null);

    useEffect(() => {
        sourceRef.current = source;
    }, [source]);

    useEffect(
        () => () => {
            sourceRef.current?.bitmap.close();
        },
        [],
    );

    const dimensions = useMemo(
        () => resolveCoverDimensions(options.preset, options.scale),
        [options.preset, options.scale],
    );
    const safeZone = useMemo(
        () => computeSafeZone(options.preset, options.scale),
        [options.preset, options.scale],
    );

    const updateOption = useCallback(<K extends keyof FacebookCoverOptions>(key: K, value: FacebookCoverOptions[K]) => {
        setOptions((prev) => ({ ...prev, [key]: value }));
        setError(null);
        setStatus(null);
        setCopied(false);
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        canvas.width = dimensions.width;
        canvas.height = dimensions.height;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const drawableSource: CoverImageSource | null = source
            ? { width: source.width, height: source.height, drawable: source.bitmap }
            : null;
        try {
            renderFacebookCoverToContext(ctx, dimensions.width, dimensions.height, options, drawableSource);
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : "Could not render the cover preview.");
        }
    }, [dimensions.height, dimensions.width, options, source]);

    const handleFile = useCallback(async (file: File) => {
        setError(null);
        setStatus(null);
        setCopied(false);
        try {
            validateFacebookCoverImageFile(file);
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : "Unsupported image file.");
            return;
        }

        if (typeof createImageBitmap !== "function") {
            setError("This browser does not support decoding images locally.");
            return;
        }

        setBusy(true);
        try {
            const bitmap = await createImageBitmap(file);
            setSource((prev) => {
                prev?.bitmap.close();
                return {
                    fileName: file.name,
                    width: bitmap.width,
                    height: bitmap.height,
                    bitmap,
                };
            });
            setOptions((prev) => ({
                ...prev,
                zoom: 1,
                offsetX: 0,
                offsetY: 0,
            }));
            setStatus(`Loaded ${file.name} (${bitmap.width} × ${bitmap.height} px).`);
        } catch {
            setError("Could not decode this image. Try a valid PNG, JPEG, WebP or GIF file.");
        } finally {
            setBusy(false);
        }
    }, []);

    const removePhoto = () => {
        setSource((prev) => {
            prev?.bitmap.close();
            return null;
        });
        setOptions((prev) => ({ ...prev, zoom: 1, offsetX: 0, offsetY: 0 }));
        setError(null);
        setStatus("Photo removed. Using background theme.");
        setCopied(false);
    };

    const applyTheme = (theme: CoverThemePreset) => {
        setOptions((prev) => ({
            ...prev,
            backgroundType: theme.backgroundType,
            backgroundColor: theme.backgroundColor,
            gradientEndColor: theme.gradientEndColor,
            gradientAngle: theme.gradientAngle,
            textColor: theme.textColor,
        }));
        setError(null);
        setStatus(`Applied ${theme.label} theme.`);
        setCopied(false);
    };

    const resetAll = () => {
        setSource((prev) => {
            prev?.bitmap.close();
            return null;
        });
        setOptions(DEFAULT_FACEBOOK_COVER_OPTIONS);
        setShowGuides(true);
        setError(null);
        setStatus("Reset cover settings.");
        setCopied(false);
    };

    const exportCover = async () => {
        const canvas = canvasRef.current;
        if (!canvas) {
            setError("Preview canvas is not ready yet.");
            return;
        }
        setError(null);
        setBusy(true);
        try {
            const { bytes, mime } = await canvasToCoverBytes(canvas, options);
            const filename = buildCoverFilename(
                source?.fileName ?? "facebook-cover",
                options.preset,
                dimensions.width,
                dimensions.height,
                options.format,
            );
            downloadBytes(bytes, filename, mime);
            const kb = (bytes.byteLength / 1024).toFixed(1);
            setStatus(`Downloaded ${filename} (${dimensions.width} × ${dimensions.height} px, ${kb} KB).`);
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : "Could not export this cover.");
        } finally {
            setBusy(false);
        }
    };

    const copyPng = async () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        setError(null);
        if (typeof ClipboardItem === "undefined" || !navigator.clipboard?.write) {
            setError("Clipboard image copy is not supported in this browser. Use Download instead.");
            return;
        }
        setBusy(true);
        try {
            const { bytes } = await canvasToCoverBytes(canvas, { format: "png", quality: 1 });
            const blob = new Blob([bytes.slice().buffer], { type: "image/png" });
            await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
            setCopied(true);
            setStatus("Copied cover PNG to clipboard.");
        } catch {
            setError("Could not copy image to clipboard. Your browser may have blocked clipboard access.");
        } finally {
            setBusy(false);
        }
    };

    const onPreviewPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
        if (!source) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        dragRef.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            startOffsetX: options.offsetX,
            startOffsetY: options.offsetY,
        };
    };

    const onPreviewPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const dxPct = ((event.clientX - drag.startX) / rect.width) * 200;
        const dyPct = ((event.clientY - drag.startY) / rect.height) * 200;
        const nextX = Math.round(Math.min(100, Math.max(-100, drag.startOffsetX + dxPct)));
        const nextY = Math.round(Math.min(100, Math.max(-100, drag.startOffsetY + dyPct)));
        setOptions((prev) => ({ ...prev, offsetX: nextX, offsetY: nextY }));
    };

    const onPreviewPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
        if (dragRef.current?.pointerId === event.pointerId) {
            dragRef.current = null;
        }
    };

    const onPreviewKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (!source) return;
        const step = event.shiftKey ? 15 : 5;
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            updateOption("offsetX", Math.max(-100, options.offsetX - step));
        } else if (event.key === "ArrowRight") {
            event.preventDefault();
            updateOption("offsetX", Math.min(100, options.offsetX + step));
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            updateOption("offsetY", Math.max(-100, options.offsetY - step));
        } else if (event.key === "ArrowDown") {
            event.preventDefault();
            updateOption("offsetY", Math.min(100, options.offsetY + step));
        }
    };

    const lowResolution =
        source !== null && (source.width < dimensions.width || source.height < dimensions.height);

    return (
        <ToolFrame
            name="Facebook Cover Image"
            description="Create or crop Facebook profile, page, group and event cover images to exact pixel dimensions with mobile safe-zone guides. Runs 100% in your browser."
        >
            <div className="space-y-6">
                {/* Live Preview */}
                <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                        <span className="font-mono font-medium text-foreground">
                            {dimensions.preset.label} · {dimensions.width} × {dimensions.height} px
                            {options.scale === 2 ? " (2× Retina)" : ""}
                        </span>
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-7 gap-1.5 px-2 text-xs"
                            onClick={() => setShowGuides((value) => !value)}
                        >
                            {showGuides ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                            {showGuides ? "Hide safe-zone guides" : "Show safe-zone guides"}
                        </Button>
                    </div>

                    <div
                        tabIndex={source ? 0 : -1}
                        role={source ? "application" : undefined}
                        aria-label={
                            source
                                ? "Cover preview. Drag or use arrow keys to reposition the photo."
                                : "Facebook cover preview"
                        }
                        onPointerDown={onPreviewPointerDown}
                        onPointerMove={onPreviewPointerMove}
                        onPointerUp={onPreviewPointerUp}
                        onPointerCancel={onPreviewPointerUp}
                        onKeyDown={onPreviewKeyDown}
                        className={`relative w-full overflow-hidden rounded-lg border bg-muted/40 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            source ? "cursor-grab touch-none active:cursor-grabbing" : ""
                        }`}
                        style={{ aspectRatio: `${dimensions.width} / ${dimensions.height}` }}
                    >
                        <canvas
                            ref={canvasRef}
                            className="block size-full"
                            aria-label={`Facebook cover canvas preview (${dimensions.width} by ${dimensions.height} pixels)`}
                        />
                        {showGuides ? (
                            <svg
                                aria-hidden
                                viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
                                className="pointer-events-none absolute inset-0 size-full"
                            >
                                <rect
                                    x={safeZone.mobileRect.x + 1}
                                    y={safeZone.mobileRect.y + 1}
                                    width={Math.max(0, safeZone.mobileRect.width - 2)}
                                    height={Math.max(0, safeZone.mobileRect.height - 2)}
                                    fill="none"
                                    stroke="rgba(255,255,255,0.9)"
                                    strokeWidth={Math.max(2, dimensions.width / 320)}
                                    strokeDasharray={`${Math.max(6, dimensions.width / 90)} ${Math.max(4, dimensions.width / 130)}`}
                                />
                                {safeZone.avatarCircle ? (
                                    <circle
                                        cx={safeZone.avatarCircle.cx}
                                        cy={safeZone.avatarCircle.cy}
                                        r={safeZone.avatarCircle.radius}
                                        fill="rgba(15, 23, 42, 0.35)"
                                        stroke="rgba(255,255,255,0.88)"
                                        strokeWidth={Math.max(2, dimensions.width / 320)}
                                        strokeDasharray={`${Math.max(5, dimensions.width / 110)} ${Math.max(4, dimensions.width / 140)}`}
                                    />
                                ) : null}
                            </svg>
                        ) : null}
                    </div>

                    {showGuides ? (
                        <p className="text-xs text-muted-foreground">
                            Guides are preview-only and are not included in your download. Dashed box shows the mobile
                            safe crop ({safeZone.mobileRect.width} × {safeZone.mobileRect.height} px)
                            {safeZone.avatarCircle ? "; circle marks where the profile picture overlaps." : "."}
                        </p>
                    ) : null}
                </div>

                {error ? (
                    <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {error}
                    </p>
                ) : null}

                {lowResolution ? (
                    <p className="rounded-md border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-700 dark:text-amber-300">
                        Source photo is {source.width} × {source.height} px, which is smaller than {dimensions.width} ×{" "}
                        {dimensions.height} px. Upscaling may look soft — switch to 1× scale or upload a higher-resolution
                        photo for sharpest results.
                    </p>
                ) : null}

                {/* Upload Photo */}
                <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <Label className="text-sm font-semibold">Background photo (optional)</Label>
                        {source ? (
                            <Button type="button" variant="outline" size="sm" onClick={removePhoto}>
                                <Trash2 className="size-3.5" />
                                Remove photo ({source.width} × {source.height})
                            </Button>
                        ) : null}
                    </div>
                    <FileDropZone
                        accept="image/*"
                        multiple={false}
                        warnBytes={IMAGE_SIZE_WARN_BYTES}
                        className="max-w-none"
                        label={source ? `Replace "${source.fileName}"` : "Drop a photo or choose an image"}
                        description="PNG, JPEG, WebP or GIF — or leave empty to design a gradient/solid cover."
                        chooseLabel={source ? "Replace photo" : "Choose image"}
                        onFile={(file) => void handleFile(file)}
                    />
                </div>

                {/* Dimensions & Scale */}
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="fb-cover-preset">Cover preset</Label>
                        <Select
                            value={options.preset}
                            onValueChange={(value) => updateOption("preset", value as FacebookCoverPresetId)}
                        >
                            <SelectTrigger id="fb-cover-preset" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {Object.values(FACEBOOK_COVER_PRESETS).map((preset) => (
                                    <SelectItem key={preset.id} value={preset.id}>
                                        {preset.label} ({preset.width} × {preset.height})
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="fb-cover-scale">Resolution scale</Label>
                        <Select
                            value={String(options.scale)}
                            onValueChange={(value) => updateOption("scale", value === "2" ? 2 : 1)}
                        >
                            <SelectTrigger id="fb-cover-scale" className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="1">1× Standard ({dimensions.preset.width} × {dimensions.preset.height})</SelectItem>
                                <SelectItem value="2">2× Retina ({dimensions.preset.width * 2} × {dimensions.preset.height * 2})</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {/* Photo Framing */}
                {source ? (
                    <div className="space-y-4 rounded-lg border bg-muted/20 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h2 className="text-sm font-semibold">Photo framing</h2>
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="h-7 px-2 text-xs"
                                onClick={() =>
                                    setOptions((prev) => ({ ...prev, zoom: 1, offsetX: 0, offsetY: 0 }))
                                }
                            >
                                Center &amp; reset zoom
                            </Button>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="fb-cover-fit">Fit mode</Label>
                                <Select
                                    value={options.fit}
                                    onValueChange={(value) => updateOption("fit", value as FacebookCoverFit)}
                                >
                                    <SelectTrigger id="fb-cover-fit" className="w-full">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {Object.entries(FIT_LABELS).map(([value, label]) => (
                                            <SelectItem key={value} value={value}>
                                                {label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                    <Label htmlFor="fb-cover-zoom">Zoom</Label>
                                    <span className="font-mono text-xs text-muted-foreground">
                                        {options.zoom.toFixed(2)}×
                                    </span>
                                </div>
                                <Slider
                                    id="fb-cover-zoom"
                                    aria-label="Zoom"
                                    min={1}
                                    max={4}
                                    step={0.05}
                                    value={[options.zoom]}
                                    onValueChange={([value]) => updateOption("zoom", value ?? 1)}
                                />
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                    <Label htmlFor="fb-cover-offset-x">Horizontal position</Label>
                                    <span className="font-mono text-xs text-muted-foreground">{options.offsetX}%</span>
                                </div>
                                <Slider
                                    id="fb-cover-offset-x"
                                    aria-label="Horizontal position"
                                    min={-100}
                                    max={100}
                                    step={1}
                                    value={[options.offsetX]}
                                    onValueChange={([value]) => updateOption("offsetX", value ?? 0)}
                                />
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                    <Label htmlFor="fb-cover-offset-y">Vertical position</Label>
                                    <span className="font-mono text-xs text-muted-foreground">{options.offsetY}%</span>
                                </div>
                                <Slider
                                    id="fb-cover-offset-y"
                                    aria-label="Vertical position"
                                    min={-100}
                                    max={100}
                                    step={1}
                                    value={[options.offsetY]}
                                    onValueChange={([value]) => updateOption("offsetY", value ?? 0)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <Label htmlFor="fb-cover-overlay-opacity">Tint overlay (improves text contrast)</Label>
                                <span className="font-mono text-xs text-muted-foreground">
                                    {Math.round(options.overlayOpacity * 100)}%
                                </span>
                            </div>
                            <Slider
                                id="fb-cover-overlay-opacity"
                                aria-label="Tint overlay opacity"
                                min={0}
                                max={0.85}
                                step={0.05}
                                value={[options.overlayOpacity]}
                                onValueChange={([value]) => updateOption("overlayOpacity", value ?? 0)}
                            />
                        </div>
                    </div>
                ) : null}

                {/* Background Theme */}
                <div className="space-y-3 rounded-lg border bg-muted/20 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="text-sm font-semibold">Background style</h2>
                        <div className="flex flex-wrap gap-1.5">
                            {COVER_THEME_PRESETS.map((theme) => (
                                <Button
                                    key={theme.id}
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    className="h-7 gap-1.5 px-2 text-xs"
                                    onClick={() => applyTheme(theme)}
                                >
                                    <span
                                        aria-hidden
                                        className="size-3 rounded-full border"
                                        style={{
                                            background: `linear-gradient(${theme.gradientAngle}deg, ${theme.backgroundColor}, ${theme.gradientEndColor})`,
                                        }}
                                    />
                                    {theme.label}
                                </Button>
                            ))}
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                        <div className="space-y-2">
                            <Label htmlFor="fb-cover-bg-type">Fill type</Label>
                            <Select
                                value={options.backgroundType}
                                onValueChange={(value) =>
                                    updateOption("backgroundType", value as FacebookCoverBackgroundType)
                                }
                            >
                                <SelectTrigger id="fb-cover-bg-type" className="w-full">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="gradient">Linear gradient</SelectItem>
                                    <SelectItem value="solid">Solid color</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="fb-cover-bg-color">Primary color</Label>
                            <div className="flex items-center gap-2">
                                <input
                                    id="fb-cover-bg-color"
                                    type="color"
                                    aria-label="Primary color picker"
                                    value={options.backgroundColor}
                                    onChange={(event) => updateOption("backgroundColor", event.target.value)}
                                    className="h-9 w-11 cursor-pointer rounded-md border bg-background p-1"
                                />
                                <Input
                                    aria-label="Primary hex color"
                                    value={options.backgroundColor}
                                    onChange={(event) => {
                                        const val = event.target.value;
                                        if (isValidHexColor(val)) updateOption("backgroundColor", val);
                                    }}
                                    className="font-mono text-xs"
                                    maxLength={7}
                                />
                            </div>
                        </div>

                        {options.backgroundType === "gradient" ? (
                            <div className="space-y-2">
                                <Label htmlFor="fb-cover-bg-end">Gradient end color</Label>
                                <div className="flex items-center gap-2">
                                    <input
                                        id="fb-cover-bg-end"
                                        type="color"
                                        aria-label="Gradient end color picker"
                                        value={options.gradientEndColor}
                                        onChange={(event) => updateOption("gradientEndColor", event.target.value)}
                                        className="h-9 w-11 cursor-pointer rounded-md border bg-background p-1"
                                    />
                                    <Input
                                        aria-label="Gradient end hex color"
                                        value={options.gradientEndColor}
                                        onChange={(event) => {
                                            const val = event.target.value;
                                            if (isValidHexColor(val)) updateOption("gradientEndColor", val);
                                        }}
                                        className="font-mono text-xs"
                                        maxLength={7}
                                    />
                                </div>
                            </div>
                        ) : null}
                    </div>

                    {options.backgroundType === "gradient" ? (
                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <Label htmlFor="fb-cover-gradient-angle">Gradient angle</Label>
                                <span className="font-mono text-xs text-muted-foreground">
                                    {options.gradientAngle}°
                                </span>
                            </div>
                            <Slider
                                id="fb-cover-gradient-angle"
                                aria-label="Gradient angle"
                                min={0}
                                max={360}
                                step={5}
                                value={[options.gradientAngle]}
                                onValueChange={([value]) => updateOption("gradientAngle", value ?? 135)}
                            />
                        </div>
                    ) : null}
                </div>

                {/* Text Overlay */}
                <div className="space-y-4 rounded-lg border bg-muted/20 p-4">
                    <h2 className="text-sm font-semibold">Text overlay (optional)</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="fb-cover-title">Headline</Label>
                            <Input
                                id="fb-cover-title"
                                value={options.title}
                                maxLength={MAX_TITLE_LENGTH}
                                placeholder="e.g. Studio North — Design & Code"
                                onChange={(event) => updateOption("title", event.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="fb-cover-subtitle">Subtitle</Label>
                            <Input
                                id="fb-cover-subtitle"
                                value={options.subtitle}
                                maxLength={MAX_SUBTITLE_LENGTH}
                                placeholder="e.g. New release every Friday"
                                onChange={(event) => updateOption("subtitle", event.target.value)}
                            />
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                        <div className="space-y-2">
                            <Label htmlFor="fb-cover-text-align">Alignment</Label>
                            <Select
                                value={options.textAlign}
                                onValueChange={(value) => updateOption("textAlign", value as FacebookCoverTextAlign)}
                            >
                                <SelectTrigger id="fb-cover-text-align" className="w-full">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="left">Left</SelectItem>
                                    <SelectItem value="center">Center</SelectItem>
                                    <SelectItem value="right">Right</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="fb-cover-text-color">Text color</Label>
                            <div className="flex items-center gap-2">
                                <input
                                    id="fb-cover-text-color"
                                    type="color"
                                    aria-label="Text color picker"
                                    value={options.textColor}
                                    onChange={(event) => updateOption("textColor", event.target.value)}
                                    className="h-9 w-11 cursor-pointer rounded-md border bg-background p-1"
                                />
                                <Input
                                    aria-label="Text hex color"
                                    value={options.textColor}
                                    onChange={(event) => {
                                        const val = event.target.value;
                                        if (isValidHexColor(val)) updateOption("textColor", val);
                                    }}
                                    className="font-mono text-xs"
                                    maxLength={7}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <Label htmlFor="fb-cover-title-size">Headline size</Label>
                                <span className="font-mono text-xs text-muted-foreground">{options.titleSize}px</span>
                            </div>
                            <Slider
                                id="fb-cover-title-size"
                                aria-label="Headline size"
                                min={16}
                                max={120}
                                step={2}
                                value={[options.titleSize]}
                                onValueChange={([value]) => updateOption("titleSize", value ?? 44)}
                            />
                        </div>
                    </div>
                </div>

                {/* Export Controls */}
                <div className="space-y-4 rounded-lg border bg-muted/20 p-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="fb-cover-format">Export format</Label>
                            <Select
                                value={options.format}
                                onValueChange={(value) => updateOption("format", value as FacebookCoverFormat)}
                            >
                                <SelectTrigger id="fb-cover-format" className="w-full">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {Object.entries(FORMAT_LABELS).map(([value, label]) => (
                                        <SelectItem key={value} value={value}>
                                            {label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        {options.format !== "png" ? (
                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                    <Label htmlFor="fb-cover-quality">Quality</Label>
                                    <span className="font-mono text-xs text-muted-foreground">
                                        {Math.round(options.quality * 100)}%
                                    </span>
                                </div>
                                <Slider
                                    id="fb-cover-quality"
                                    aria-label="Export quality"
                                    min={0.1}
                                    max={1}
                                    step={0.02}
                                    value={[options.quality]}
                                    onValueChange={([value]) => updateOption("quality", value ?? 0.92)}
                                />
                            </div>
                        ) : (
                            <div className="flex items-center gap-2 pt-6">
                                <Checkbox
                                    id="fb-cover-guides-toggle"
                                    checked={showGuides}
                                    onCheckedChange={(checked) => setShowGuides(checked === true)}
                                />
                                <Label htmlFor="fb-cover-guides-toggle">Show safe-zone guides in preview</Label>
                            </div>
                        )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <Button type="button" disabled={busy} onClick={() => void exportCover()}>
                            <Download className="size-4" />
                            {busy ? "Exporting…" : `Download ${options.format.toUpperCase()}`}
                        </Button>
                        <Button type="button" variant="outline" disabled={busy} onClick={() => void copyPng()}>
                            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                            {copied ? "Copied PNG" : "Copy PNG"}
                        </Button>
                        <Button type="button" variant="ghost" disabled={busy} onClick={resetAll}>
                            <RotateCcw className="size-4" />
                            Reset
                        </Button>
                    </div>

                    <p aria-live="polite" className="min-h-5 text-xs text-muted-foreground">
                        {status ?? `Ready to export ${dimensions.width} × ${dimensions.height} px ${options.format.toUpperCase()}.`}
                    </p>
                </div>
            </div>
        </ToolFrame>
    );
}
