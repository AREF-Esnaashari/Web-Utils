"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { FileDropZone } from "@/components/tool-kit/file-drop-zone";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Label } from "@/components/ui/label";
import type { FilterName, FilterParams, RgbaImage } from "@/lib/image/filters";
import { processImage } from "@/lib/image/process";
import { cn } from "@/lib/utils";

export interface ImageControl {
    id: string;
    label: string;
    defaultValue: string;
    kind: "range" | "select" | "color" | "checkbox";
    min?: number;
    max?: number;
    step?: number;
    options?: { value: string; label: string }[];
}

type OutputFormat = "png" | "jpeg" | "webp" | "ico";

const MAX_PIXELS = 40_000_000;
const INPUT_CLASS =
    "block w-full rounded-md border bg-background p-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const BUTTON_CLASS =
    "rounded-md border px-3 py-1.5 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";
const MIME: Record<OutputFormat, string> = { png: "image/png", jpeg: "image/jpeg", webp: "image/webp", ico: "image/x-icon" };
const ICO_SIZES = [16, 32, 48, 256];
const EXT: Record<OutputFormat, string> = { png: "png", jpeg: "jpg", webp: "webp", ico: "ico" };

async function decode(file: File): Promise<RgbaImage> {
    let bitmap: ImageBitmap;
    try {
        bitmap = await createImageBitmap(file);
    } catch {
        throw new Error(`This browser cannot read ${file.name}. Try PNG, JPG, WebP, GIF, BMP or AVIF.`);
    }
    if (bitmap.width * bitmap.height > MAX_PIXELS) {
        bitmap.close();
        throw new Error("This image is larger than 40 megapixels. Resize it first.");
    }
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) throw new Error("Canvas is not available in this browser.");
    ctx.drawImage(bitmap, 0, 0);
    bitmap.close();
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
    return { width: data.width, height: data.height, pixels: data.data };
}

function toCanvas(img: RgbaImage, flattenOnto?: string): HTMLCanvasElement {
    const canvas = document.createElement("canvas");
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext("2d")!;
    if (flattenOnto) {
        ctx.fillStyle = flattenOnto;
        ctx.fillRect(0, 0, img.width, img.height);
        const layer = document.createElement("canvas");
        layer.width = img.width;
        layer.height = img.height;
        layer.getContext("2d")!.putImageData(new ImageData(new Uint8ClampedArray(img.pixels), img.width, img.height), 0, 0);
        ctx.drawImage(layer, 0, 0);
    } else ctx.putImageData(new ImageData(new Uint8ClampedArray(img.pixels), img.width, img.height), 0, 0);
    return canvas;
}

/**
 * Image filter / converter: drop an image, adjust controls, preview and
 * download. Pixel work runs in the image worker (lib/image/filters.ts).
 * With `report`, the tool shows text computed from the pixels instead.
 */
export function ImageFilterTool({
    name,
    description,
    filter = "none",
    controls = [],
    outputFormat,
    icoSizes = ICO_SIZES,
    defaultFormat = "png",
    report,
    reportFile,
}: {
    name: string;
    description: string;
    filter?: FilterName;
    controls?: ImageControl[];
    /** Fixed output format (converters). */
    outputFormat?: OutputFormat;
    defaultFormat?: OutputFormat;
    /** Icon sizes packed into the file when the output is ICO. */
    icoSizes?: number[];
    /** Text output computed from the decoded image instead of an edited image. */
    report?: (img: RgbaImage, values: Record<string, string>, file: File) => string | Promise<string>;
    reportFile?: string;
}) {
    const baseId = useId();
    const defaults = useMemo(() => Object.fromEntries(controls.map((c) => [c.id, c.defaultValue])), [controls]);
    const [values, setValues] = useState<Record<string, string>>(defaults);
    const [file, setFile] = useState<File | null>(null);
    const [source, setSource] = useState<RgbaImage | null>(null);
    const [result, setResult] = useState<RgbaImage | null>(null);
    const [text, setText] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    const [format, setFormat] = useState<OutputFormat>(outputFormat ?? defaultFormat);
    const [quality, setQuality] = useState(0.92);
    const [background, setBackground] = useState("#ffffff");
    const previewRef = useRef<HTMLCanvasElement>(null);
    const runId = useRef(0);

    const onFiles = useCallback(async (files: File[]) => {
        const f = files[0];
        if (!f) return;
        setError(null);
        setResult(null);
        setText("");
        setBusy(true);
        try {
            setSource(await decode(f));
            setFile(f);
        } catch (e) {
            setError((e as Error).message);
            setSource(null);
        } finally {
            setBusy(false);
        }
    }, []);

    useEffect(() => {
        if (!source || !file) return;
        const id = ++runId.current;
        const timer = window.setTimeout(async () => {
            setBusy(true);
            try {
                if (report) {
                    const out = await report(source, values, file);
                    if (id === runId.current) setText(out);
                    return;
                }
                const params: FilterParams = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v === "true" ? true : v === "false" ? false : /^-?\d+(\.\d+)?$/.test(v) ? Number(v) : v]));
                const res = await processImage({ op: "filter", width: source.width, height: source.height, pixels: source.pixels.slice().buffer, filter, params });
                if (id === runId.current) {
                    setResult({ width: res.width, height: res.height, pixels: new Uint8ClampedArray(res.pixels) });
                    setError(null);
                }
            } catch (e) {
                if (id === runId.current) setError((e as Error).message);
            } finally {
                if (id === runId.current) setBusy(false);
            }
        }, 120);
        return () => window.clearTimeout(timer);
    }, [source, file, values, filter, report]);

    useEffect(() => {
        const canvas = previewRef.current;
        if (!canvas || !result) return;
        canvas.width = result.width;
        canvas.height = result.height;
        canvas.getContext("2d")?.putImageData(new ImageData(new Uint8ClampedArray(result.pixels), result.width, result.height), 0, 0);
    }, [result]);

    const save = (blob: Blob) => {
        if (!file) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${file.name.replace(/\.[^.]+$/, "")}${filter === "none" ? "" : `-${filter}`}.${EXT[format]}`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const downloadIco = async (img: RgbaImage) => {
        const [{ applyFilter }, { buildIco }] = await Promise.all([import("@/lib/image/filters"), import("@/lib/image/frames")]);
        const square = applyFilter("square", img, { mode: "pad" });
        const entries = await Promise.all(
            icoSizes.map(async (size) => {
                const icon = applyFilter("resize", square, { mode: "exact", width: size, height: size, keepAspect: false });
                const blob = await new Promise<Blob | null>((done) => toCanvas(icon).toBlob(done, "image/png"));
                if (!blob) throw new Error("This browser cannot export PNG.");
                return { size, png: new Uint8Array(await blob.arrayBuffer()) };
            }),
        );
        save(new Blob([buildIco(entries) as BlobPart], { type: MIME.ico }));
    };

    const download = () => {
        if (!result || !file) return;
        if (format === "ico") {
            downloadIco(result).catch((e: Error) => setError(e.message));
            return;
        }
        const canvas = toCanvas(result, format === "jpeg" ? background : undefined);
        canvas.toBlob(
            (blob) => {
                if (!blob) return setError(`This browser cannot export ${format.toUpperCase()}. Choose another format.`);
                if (format === "webp" && blob.type !== "image/webp") return setError("This browser cannot encode WebP; choose PNG or JPG.");
                save(blob);
            },
            MIME[format],
            format === "png" ? undefined : quality,
        );
    };

    const reset = () => {
        setFile(null);
        setSource(null);
        setResult(null);
        setText("");
        setError(null);
    };

    return (
        <ToolFrame name={name} description={description}>
            <div className="space-y-5">
                {!file ? (
                    <FileDropZone
                        accept="image/*"
                        label="Drop an image here, or click to choose"
                        description="PNG, JPG, WebP, GIF, BMP or AVIF. The image never leaves this device."
                        onFile={(f) => void onFiles([f])}
                    />
                ) : (
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                        <span className="truncate font-medium">{file.name}</span>
                        {source ? <span className="text-muted-foreground">{source.width} × {source.height}</span> : null}
                        <button type="button" className={BUTTON_CLASS} onClick={reset}>
                            Choose another image
                        </button>
                    </div>
                )}
                {controls.length ? (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {controls.map((c) => {
                            const id = `${baseId}-${c.id}`;
                            const v = values[c.id] ?? "";
                            const set = (nv: string) => setValues((prev) => ({ ...prev, [c.id]: nv }));
                            if (c.kind === "checkbox")
                                return (
                                    <label key={c.id} htmlFor={id} className="flex items-center gap-2 text-sm">
                                        <input id={id} type="checkbox" checked={v === "true"} onChange={(e) => set(e.target.checked ? "true" : "false")} />
                                        {c.label}
                                    </label>
                                );
                            return (
                                <div key={c.id} className="space-y-1">
                                    <Label htmlFor={id}>
                                        {c.label}
                                        {c.kind === "range" ? <span className="ml-2 font-normal text-muted-foreground">{v}</span> : null}
                                    </Label>
                                    {c.kind === "select" ? (
                                        <select id={id} className={INPUT_CLASS} value={v} onChange={(e) => set(e.target.value)}>
                                            {c.options?.map((o) => (
                                                <option key={o.value} value={o.value}>
                                                    {o.label}
                                                </option>
                                            ))}
                                        </select>
                                    ) : c.kind === "color" ? (
                                        <div className="flex gap-2">
                                            <input type="color" aria-label={`${c.label} picker`} className="h-9 w-12 rounded border bg-background" value={/^#[0-9a-f]{6}$/i.test(v) ? v : "#000000"} onChange={(e) => set(e.target.value)} />
                                            <input id={id} className={INPUT_CLASS} value={v} onChange={(e) => set(e.target.value)} />
                                        </div>
                                    ) : (
                                        <input id={id} type="range" className="w-full" min={c.min ?? 0} max={c.max ?? 100} step={c.step ?? 1} value={v} onChange={(e) => set(e.target.value)} />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                ) : null}
                <div aria-live="polite">
                    {error ? (
                        <p role="alert" className="text-sm text-destructive">
                            {error}
                        </p>
                    ) : null}
                    {busy ? <p className="text-sm text-muted-foreground">Working…</p> : null}
                </div>
                {report ? (
                    text ? (
                        <div className="space-y-2">
                            <div className="flex gap-2">
                                <button type="button" className={BUTTON_CLASS} onClick={() => void navigator.clipboard?.writeText(text)}>
                                    Copy
                                </button>
                                <button
                                    type="button"
                                    className={BUTTON_CLASS}
                                    onClick={() => {
                                        const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
                                        const a = document.createElement("a");
                                        a.href = url;
                                        a.download = reportFile ?? "result.txt";
                                        a.click();
                                        URL.revokeObjectURL(url);
                                    }}
                                >
                                    Download
                                </button>
                            </div>
                            <pre className="max-h-[32rem] overflow-auto whitespace-pre rounded-md border bg-muted/30 p-3 font-mono text-[10px] leading-tight sm:text-xs">{text}</pre>
                        </div>
                    ) : null
                ) : result ? (
                    <div className="space-y-3">
                        <div
                            className="overflow-hidden rounded-md border"
                            style={{ backgroundImage: "repeating-conic-gradient(#8882 0 25%, transparent 0 50%)", backgroundSize: "16px 16px" }}
                        >
                            <canvas ref={previewRef} className="mx-auto block h-auto max-h-[28rem] max-w-full" aria-label={`${name} preview`} />
                        </div>
                        <div className="flex flex-wrap items-end gap-3">
                            {outputFormat ? (
                                <p className="text-sm">
                                    Output: <strong>{outputFormat.toUpperCase()}</strong> · {outputFormat === "ico" ? `${icoSizes.join(", ")} px` : `${result.width} × ${result.height}`}
                                </p>
                            ) : (
                                <div className="space-y-1">
                                    <Label htmlFor={`${baseId}-fmt`}>Format</Label>
                                    <select id={`${baseId}-fmt`} className={INPUT_CLASS} value={format} onChange={(e) => setFormat(e.target.value as OutputFormat)}>
                                        <option value="png">PNG (keeps transparency)</option>
                                        <option value="jpeg">JPG</option>
                                        <option value="webp">WebP</option>
                                    </select>
                                </div>
                            )}
                            {format !== "png" && format !== "ico" ? (
                                <div className="space-y-1">
                                    <Label htmlFor={`${baseId}-q`}>Quality {Math.round(quality * 100)}%</Label>
                                    <input id={`${baseId}-q`} type="range" min={0.4} max={1} step={0.01} value={quality} onChange={(e) => setQuality(Number(e.target.value))} />
                                </div>
                            ) : null}
                            {format === "jpeg" ? (
                                <div className="space-y-1">
                                    <Label htmlFor={`${baseId}-bg`}>Background for transparent areas</Label>
                                    <input id={`${baseId}-bg`} type="color" className="h-9 w-12 rounded border bg-background" value={background} onChange={(e) => setBackground(e.target.value)} />
                                </div>
                            ) : null}
                            <button type="button" className={cn(BUTTON_CLASS, "font-medium")} disabled={busy} onClick={download}>
                                Download {EXT[format].toUpperCase()}
                            </button>
                        </div>
                    </div>
                ) : null}
            </div>
        </ToolFrame>
    );
}
