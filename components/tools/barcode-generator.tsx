"use client";

import { useMemo, useState } from "react";
import { Barcode as BarcodeIcon, Check, Copy, Download, RotateCcw } from "lucide-react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { downloadBytes } from "@/lib/download";
import {
    BARCODE_FORMATS,
    BARCODE_FORMAT_META,
    DEFAULT_BACKGROUND,
    DEFAULT_BAR_HEIGHT,
    DEFAULT_FONT_SIZE,
    DEFAULT_FOREGROUND,
    DEFAULT_MODULE_WIDTH,
    DEFAULT_QUIET_ZONE,
    MAX_BAR_HEIGHT,
    MAX_FONT_SIZE,
    MAX_MODULE_WIDTH,
    MAX_QUIET_ZONE,
    MIN_BAR_HEIGHT,
    MIN_FONT_SIZE,
    MIN_MODULE_WIDTH,
    MIN_QUIET_ZONE,
    generateBarcode,
    type BarcodeFormat,
    type GeneratedBarcode,
} from "@/lib/barcode";

async function renderBarcodeToRasterBytes(
    barcode: GeneratedBarcode,
    mimeType: "image/png" | "image/webp",
    scale = 2,
): Promise<Uint8Array> {
    const canvas = document.createElement("canvas");
    canvas.width = barcode.svgWidth * scale;
    canvas.height = barcode.svgHeight * scale;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
        throw new Error("Could not initialize 2D canvas for image export.");
    }

    ctx.scale(scale, scale);

    if (barcode.options.backgroundColor !== "transparent") {
        ctx.fillStyle = barcode.options.backgroundColor;
        ctx.fillRect(0, 0, barcode.svgWidth, barcode.svgHeight);
    }

    const topPadding = 10;
    const guardExtension = barcode.options.showText
        ? Math.min(8, Math.round(barcode.options.fontSize * 0.45))
        : 0;
    const offsetX = barcode.options.quietZone * barcode.options.moduleWidth;

    ctx.fillStyle = barcode.options.foregroundColor;
    for (const bar of barcode.bars) {
        const x = offsetX + bar.x * barcode.options.moduleWidth;
        const w = bar.width * barcode.options.moduleWidth;
        const h = bar.guard ? barcode.options.barHeight + guardExtension : barcode.options.barHeight;
        ctx.fillRect(x, topPadding, w, h);
    }

    if (barcode.options.showText) {
        const baselineY = topPadding + barcode.options.barHeight + Math.round(barcode.options.fontSize * 1.15);
        ctx.textBaseline = "alphabetic";
        for (const label of barcode.labels) {
            const x = offsetX + label.centerX * barcode.options.moduleWidth;
            const size = Math.round(barcode.options.fontSize * (label.scale ?? 1));
            ctx.font = `${size}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
            ctx.textAlign = label.align === "start" ? "left" : label.align === "end" ? "right" : "center";
            ctx.fillText(label.text, x, baselineY);
        }
    }

    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, mimeType, 0.95));
    if (!blob) {
        throw new Error(`Could not encode ${mimeType} image.`);
    }
    const buffer = await blob.arrayBuffer();
    return new Uint8Array(buffer);
}

export function BarcodeGeneratorPage() {
    const [format, setFormat] = useState<BarcodeFormat>("code128");
    const [value, setValue] = useState<string>(BARCODE_FORMAT_META.code128.sample);
    const [moduleWidthInput, setModuleWidthInput] = useState<string>(String(DEFAULT_MODULE_WIDTH));
    const [barHeightInput, setBarHeightInput] = useState<string>(String(DEFAULT_BAR_HEIGHT));
    const [quietZoneInput, setQuietZoneInput] = useState<string>(String(DEFAULT_QUIET_ZONE));
    const [fontSizeInput, setFontSizeInput] = useState<string>(String(DEFAULT_FONT_SIZE));
    const [showText, setShowText] = useState<boolean>(true);
    const [includeChecksum, setIncludeChecksum] = useState<boolean>(false);
    const [foregroundColor, setForegroundColor] = useState<string>(DEFAULT_FOREGROUND);
    const [backgroundColor, setBackgroundColor] = useState<string>(DEFAULT_BACKGROUND);
    const [transparentBg, setTransparentBg] = useState<boolean>(false);

    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [exportError, setExportError] = useState<string | null>(null);

    const computed = useMemo<{ result: GeneratedBarcode | null; error: string | null }>(() => {
        try {
            const parseNum = (raw: string, label: string, min: number, max: number): number => {
                if (!raw.trim()) throw new Error(`Enter a value for ${label} (${min}–${max}).`);
                const n = Number(raw.trim());
                if (!Number.isInteger(n)) {
                    throw new Error(`${label} must be a whole number (${min}–${max}).`);
                }
                return n;
            };

            const res = generateBarcode({
                format,
                value,
                moduleWidth: parseNum(moduleWidthInput, "Bar width", MIN_MODULE_WIDTH, MAX_MODULE_WIDTH),
                barHeight: parseNum(barHeightInput, "Bar height", MIN_BAR_HEIGHT, MAX_BAR_HEIGHT),
                quietZone: parseNum(quietZoneInput, "Quiet zone", MIN_QUIET_ZONE, MAX_QUIET_ZONE),
                fontSize: parseNum(fontSizeInput, "Font size", MIN_FONT_SIZE, MAX_FONT_SIZE),
                showText,
                foregroundColor,
                backgroundColor: transparentBg ? "transparent" : backgroundColor,
                includeChecksum,
            });
            return { result: res, error: null };
        } catch (err) {
            return {
                result: null,
                error: err instanceof Error ? err.message : "Could not generate barcode.",
            };
        }
    }, [
        format,
        value,
        moduleWidthInput,
        barHeightInput,
        quietZoneInput,
        fontSizeInput,
        showText,
        foregroundColor,
        backgroundColor,
        transparentBg,
        includeChecksum,
    ]);

    const formatMeta = BARCODE_FORMAT_META[format];

    const copyText = async (text: string, id: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedId(id);
            setExportError(null);
            window.setTimeout(() => {
                setCopiedId((current) => (current === id ? null : current));
            }, 1500);
        } catch {
            setExportError("Clipboard access was blocked. Copy from the page output manually.");
        }
    };

    const handleDownloadSvg = () => {
        if (!computed.result) return;
        const safeName = computed.result.normalizedValue.replace(/[^A-Za-z0-9_-]+/g, "-") || "barcode";
        downloadBytes(
            new TextEncoder().encode(computed.result.svg + "\n"),
            `barcode-${format}-${safeName}.svg`,
            "image/svg+xml;charset=utf-8",
        );
    };

    const handleDownloadRaster = async (kind: "png" | "webp") => {
        if (!computed.result) return;
        try {
            setExportError(null);
            const mime = kind === "png" ? "image/png" : "image/webp";
            const bytes = await renderBarcodeToRasterBytes(computed.result, mime, 2);
            const safeName = computed.result.normalizedValue.replace(/[^A-Za-z0-9_-]+/g, "-") || "barcode";
            downloadBytes(bytes, `barcode-${format}-${safeName}.${kind}`, mime);
        } catch (err) {
            setExportError(err instanceof Error ? err.message : `Failed to export ${kind.toUpperCase()}.`);
        }
    };

    const handleSelectFormat = (nextFormat: BarcodeFormat) => {
        setFormat(nextFormat);
        setExportError(null);
    };

    const previewResult = computed.result;
    const previewOffsetX = previewResult
        ? previewResult.options.quietZone * previewResult.options.moduleWidth
        : 0;
    const previewGuardExt = previewResult?.options.showText
        ? Math.min(8, Math.round(previewResult.options.fontSize * 0.45))
        : 0;

    return (
        <ToolFrame
            name="Barcode Generator"
            description="Generate crisp 1D barcodes (Code 128, EAN-13, EAN-8, UPC-A, Code 39, ITF-14) with automatic GS1 check digit calculation and SVG, PNG, or WebP download in your browser."
        >
            <div className="space-y-6">
                <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <Label htmlFor="barcode-format">Symbology / Format</Label>
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-7 gap-1.5 px-2 text-xs"
                            onClick={() => {
                                setValue(formatMeta.sample);
                                setExportError(null);
                            }}
                        >
                            <RotateCcw className="size-3.5" aria-hidden />
                            Load {formatMeta.shortLabel} sample
                        </Button>
                    </div>
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                        <Select
                            value={format}
                            onValueChange={(val) => handleSelectFormat(val as BarcodeFormat)}
                        >
                            <SelectTrigger id="barcode-format" aria-label="Barcode format" className="w-full sm:w-72">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {BARCODE_FORMATS.map((fmt) => (
                                    <SelectItem key={fmt} value={fmt}>
                                        {BARCODE_FORMAT_META[fmt].label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <div className="flex flex-wrap gap-1.5">
                            {BARCODE_FORMATS.map((fmt) => (
                                <Button
                                    key={fmt}
                                    type="button"
                                    size="sm"
                                    variant={format === fmt ? "default" : "outline"}
                                    className="h-8 text-xs"
                                    onClick={() => {
                                        setFormat(fmt);
                                        setValue(BARCODE_FORMAT_META[fmt].sample);
                                        setExportError(null);
                                    }}
                                >
                                    {BARCODE_FORMAT_META[fmt].shortLabel}
                                </Button>
                            ))}
                        </div>
                    </div>
                    <p className="text-xs text-muted-foreground">{formatMeta.description}</p>
                </div>

                <div className="space-y-1.5">
                    <Label htmlFor="barcode-value">Barcode Value</Label>
                    <Input
                        id="barcode-value"
                        value={value}
                        placeholder={formatMeta.placeholder}
                        onChange={(e) => {
                            setValue(e.target.value);
                            setExportError(null);
                        }}
                        className="font-mono"
                    />
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="space-y-1.5">
                        <Label htmlFor="barcode-module-width">
                            Bar Width ({MIN_MODULE_WIDTH}–{MAX_MODULE_WIDTH} px)
                        </Label>
                        <Input
                            id="barcode-module-width"
                            type="number"
                            min={MIN_MODULE_WIDTH}
                            max={MAX_MODULE_WIDTH}
                            step={1}
                            value={moduleWidthInput}
                            onChange={(e) => setModuleWidthInput(e.target.value)}
                        />
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="barcode-height">
                            Bar Height ({MIN_BAR_HEIGHT}–{MAX_BAR_HEIGHT} px)
                        </Label>
                        <Input
                            id="barcode-height"
                            type="number"
                            min={MIN_BAR_HEIGHT}
                            max={MAX_BAR_HEIGHT}
                            step={5}
                            value={barHeightInput}
                            onChange={(e) => setBarHeightInput(e.target.value)}
                        />
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="barcode-quiet-zone">
                            Quiet Zone ({MIN_QUIET_ZONE}–{MAX_QUIET_ZONE} modules)
                        </Label>
                        <Input
                            id="barcode-quiet-zone"
                            type="number"
                            min={MIN_QUIET_ZONE}
                            max={MAX_QUIET_ZONE}
                            step={1}
                            value={quietZoneInput}
                            onChange={(e) => setQuietZoneInput(e.target.value)}
                        />
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="barcode-font-size">
                            Label Font Size ({MIN_FONT_SIZE}–{MAX_FONT_SIZE} px)
                        </Label>
                        <Input
                            id="barcode-font-size"
                            type="number"
                            min={MIN_FONT_SIZE}
                            max={MAX_FONT_SIZE}
                            step={1}
                            disabled={!showText}
                            value={fontSizeInput}
                            onChange={(e) => setFontSizeInput(e.target.value)}
                        />
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="space-y-1.5">
                        <Label htmlFor="barcode-fg">Bar Color</Label>
                        <div className="flex items-center gap-2">
                            <input
                                type="color"
                                aria-label="Pick bar color"
                                value={/^#[0-9a-fA-F]{6}$/.test(foregroundColor) ? foregroundColor : "#000000"}
                                onChange={(e) => setForegroundColor(e.target.value)}
                                className="h-9 w-11 cursor-pointer rounded-md border bg-transparent p-1"
                            />
                            <Input
                                id="barcode-fg"
                                value={foregroundColor}
                                maxLength={7}
                                onChange={(e) => setForegroundColor(e.target.value)}
                                className="font-mono"
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="barcode-bg">Background Color</Label>
                        <div className="flex items-center gap-2">
                            <input
                                type="color"
                                aria-label="Pick background color"
                                disabled={transparentBg}
                                value={/^#[0-9a-fA-F]{6}$/.test(backgroundColor) ? backgroundColor : "#ffffff"}
                                onChange={(e) => setBackgroundColor(e.target.value)}
                                className="h-9 w-11 cursor-pointer rounded-md border bg-transparent p-1 disabled:opacity-40"
                            />
                            <Input
                                id="barcode-bg"
                                disabled={transparentBg}
                                value={transparentBg ? "transparent" : backgroundColor}
                                maxLength={11}
                                onChange={(e) => setBackgroundColor(e.target.value)}
                                className="font-mono"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col justify-center gap-3 pt-2">
                        <div className="flex items-center gap-2">
                            <Switch
                                id="barcode-show-text"
                                checked={showText}
                                onCheckedChange={setShowText}
                            />
                            <Label htmlFor="barcode-show-text" className="cursor-pointer">
                                Show human-readable label
                            </Label>
                        </div>

                        <div className="flex items-center gap-2">
                            <Switch
                                id="barcode-transparent-bg"
                                checked={transparentBg}
                                onCheckedChange={setTransparentBg}
                            />
                            <Label htmlFor="barcode-transparent-bg" className="cursor-pointer">
                                Transparent background
                            </Label>
                        </div>

                        {formatMeta.supportsChecksumToggle && (
                            <div className="flex items-center gap-2">
                                <Switch
                                    id="barcode-mod43"
                                    checked={includeChecksum}
                                    onCheckedChange={setIncludeChecksum}
                                />
                                <Label htmlFor="barcode-mod43" className="cursor-pointer">
                                    Append Mod-43 check digit
                                </Label>
                            </div>
                        )}
                    </div>
                </div>

                {(computed.error || exportError) && (
                    <div
                        role="alert"
                        className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                    >
                        {computed.error ?? exportError}
                    </div>
                )}

                {previewResult && (
                    <div className="space-y-4 border-t pt-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                                <Badge variant="secondary" className="gap-1">
                                    <BarcodeIcon className="size-3" aria-hidden />
                                    {formatMeta.shortLabel}
                                </Badge>
                                <Badge variant="outline" className="font-mono">
                                    Value: {previewResult.normalizedValue}
                                </Badge>
                                {previewResult.checkDigit !== null && (
                                    <Badge variant="outline">
                                        Check digit: {previewResult.checkDigit}
                                    </Badge>
                                )}
                                <Badge variant="outline">
                                    {previewResult.totalModules} modules · {previewResult.svgWidth}×{previewResult.svgHeight} px
                                </Badge>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    className="gap-1.5 text-xs"
                                    onClick={() => void copyText(previewResult.normalizedValue, "value")}
                                >
                                    {copiedId === "value" ? (
                                        <Check className="size-3.5" aria-hidden />
                                    ) : (
                                        <Copy className="size-3.5" aria-hidden />
                                    )}
                                    {copiedId === "value" ? "Copied value" : "Copy value"}
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    className="gap-1.5 text-xs"
                                    onClick={() => void copyText(previewResult.svg, "svg")}
                                >
                                    {copiedId === "svg" ? (
                                        <Check className="size-3.5" aria-hidden />
                                    ) : (
                                        <Copy className="size-3.5" aria-hidden />
                                    )}
                                    {copiedId === "svg" ? "Copied SVG" : "Copy SVG"}
                                </Button>
                                <Button
                                    type="button"
                                    size="sm"
                                    className="gap-1.5 text-xs"
                                    onClick={handleDownloadSvg}
                                >
                                    <Download className="size-3.5" aria-hidden />
                                    SVG
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    className="gap-1.5 text-xs"
                                    onClick={() => void handleDownloadRaster("png")}
                                >
                                    <Download className="size-3.5" aria-hidden />
                                    PNG (2x)
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    className="gap-1.5 text-xs"
                                    onClick={() => void handleDownloadRaster("webp")}
                                >
                                    <Download className="size-3.5" aria-hidden />
                                    WebP (2x)
                                </Button>
                            </div>
                        </div>

                        <div
                            className="flex min-h-40 items-center justify-center overflow-auto rounded-xl border p-6"
                            style={
                                transparentBg
                                    ? {
                                          backgroundImage:
                                              "linear-gradient(45deg, rgba(128,128,128,0.14) 25%, transparent 25%), linear-gradient(-45deg, rgba(128,128,128,0.14) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(128,128,128,0.14) 75%), linear-gradient(-45deg, transparent 75%, rgba(128,128,128,0.14) 75%)",
                                          backgroundSize: "16px 16px",
                                          backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0",
                                      }
                                    : undefined
                            }
                        >
                            <svg
                                data-testid="barcode-preview-svg"
                                xmlns="http://www.w3.org/2000/svg"
                                width={previewResult.svgWidth}
                                height={previewResult.svgHeight}
                                viewBox={`0 0 ${previewResult.svgWidth} ${previewResult.svgHeight}`}
                                role="img"
                                aria-label={`${formatMeta.shortLabel} barcode for ${previewResult.normalizedValue}`}
                                className="max-w-full shrink-0"
                            >
                                {previewResult.options.backgroundColor !== "transparent" && (
                                    <rect
                                        width={previewResult.svgWidth}
                                        height={previewResult.svgHeight}
                                        fill={previewResult.options.backgroundColor}
                                    />
                                )}
                                <g fill={previewResult.options.foregroundColor}>
                                    {previewResult.bars.map((bar, idx) => (
                                        <rect
                                            key={`${bar.x}-${idx}`}
                                            x={previewOffsetX + bar.x * previewResult.options.moduleWidth}
                                            y={10}
                                            width={bar.width * previewResult.options.moduleWidth}
                                            height={
                                                bar.guard
                                                    ? previewResult.options.barHeight + previewGuardExt
                                                    : previewResult.options.barHeight
                                            }
                                        />
                                    ))}
                                </g>
                                {previewResult.options.showText && (
                                    <g
                                        fill={previewResult.options.foregroundColor}
                                        fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
                                    >
                                        {previewResult.labels.map((label, idx) => (
                                            <text
                                                key={`${label.text}-${idx}`}
                                                x={
                                                    Math.round(
                                                        (previewOffsetX +
                                                            label.centerX * previewResult.options.moduleWidth) *
                                                            100,
                                                    ) / 100
                                                }
                                                y={
                                                    10 +
                                                    previewResult.options.barHeight +
                                                    Math.round(previewResult.options.fontSize * 1.15)
                                                }
                                                textAnchor={label.align ?? "middle"}
                                                fontSize={Math.round(
                                                    previewResult.options.fontSize * (label.scale ?? 1),
                                                )}
                                            >
                                                {label.text}
                                            </text>
                                        ))}
                                    </g>
                                )}
                            </svg>
                        </div>
                    </div>
                )}
            </div>
        </ToolFrame>
    );
}
