"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Image as ImageIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FileDropZone } from "@/components/tool-kit/file-drop-zone";
import { OperationStatus, type OperationPhase } from "@/components/tool-kit/operation-status";
import { IMAGE_PIXEL_WORKER_THRESHOLD, IMAGE_SIZE_WARN_BYTES, formatBytes } from "@/lib/files";
import { disposeImageWorker, processImage } from "@/lib/image/process";
import { WorkerCancelledError } from "@/lib/workers/tool-worker";
import { AdjustmentControls } from "./adjustment-controls";
import { CropOverlay } from "./crop-overlay";
import {
    blobFromEncoded,
    canvasFromPixels,
    cloneCanvas,
    copyCanvasPixels,
    cropCanvas,
    downloadBlob,
    exportCanvas,
    flipCanvas,
    loadImageAsCanvas,
    renderWithFilter,
    resizeCanvas,
    rotateCanvas90,
} from "./canvas-ops";
import { buildCanvasFilter, CropRect, DEFAULT_ADJUSTMENTS, DEFAULT_CROP_RECT, ExportFormat, ImageAdjustments, withExtension } from "./types";

interface ToolOp {
    phase: OperationPhase;
    progress?: number;
    message?: string;
    error?: string;
}

export function ImageEditorContainer() {
    const [originalCanvas, setOriginalCanvas] = useState<HTMLCanvasElement | null>(null);
    const [workingCanvas, setWorkingCanvas] = useState<HTMLCanvasElement | null>(null);
    const [fileName, setFileName] = useState("image");

    const [cropMode, setCropMode] = useState(false);
    const [cropRect, setCropRect] = useState<CropRect>(DEFAULT_CROP_RECT);

    const [resizeWidth, setResizeWidth] = useState(0);
    const [resizeHeight, setResizeHeight] = useState(0);
    const [keepAspect, setKeepAspect] = useState(true);

    const [adjustments, setAdjustments] = useState<ImageAdjustments>(DEFAULT_ADJUSTMENTS);
    const [exportFormat, setExportFormat] = useState<ExportFormat>("png");
    const [exportQuality, setExportQuality] = useState(0.92);
    const [fileMeta, setFileMeta] = useState<{ name: string; type: string; size: number } | null>(null);
    const [op, setOp] = useState<ToolOp>({ phase: "idle" });
    const [elapsedMs, setElapsedMs] = useState(0);

    const previewCanvasRef = useRef<HTMLCanvasElement>(null);
    const abortRef = useRef<AbortController | null>(null);
    const opStartedAt = useRef(0);

    useEffect(() => () => disposeImageWorker(), []);

    useEffect(() => {
        if (op.phase !== "processing" && op.phase !== "loading") return;
        const timer = window.setInterval(() => setElapsedMs(Date.now() - opStartedAt.current), 250);
        return () => window.clearInterval(timer);
    }, [op.phase]);

    useEffect(() => {
        const preview = previewCanvasRef.current;
        if (!preview || !workingCanvas) return;
        preview.width = workingCanvas.width;
        preview.height = workingCanvas.height;
        const ctx = preview.getContext("2d");
        if (!ctx) return;
        ctx.clearRect(0, 0, preview.width, preview.height);
        ctx.filter = buildCanvasFilter(adjustments);
        ctx.drawImage(workingCanvas, 0, 0);
    }, [workingCanvas, adjustments]);

    const loadFile = async (f: File) => {
        if (!f.type.startsWith("image/")) {
            toast.error("Please choose an image file.");
            return;
        }
        try {
            const canvas = await loadImageAsCanvas(f);
            setFileName(f.name.replace(/\.[^./\\]+$/, ""));
            setFileMeta({ name: f.name, type: f.type || "image", size: f.size });
            setOriginalCanvas(canvas);
            setWorkingCanvas(cloneCanvas(canvas));
            setResizeWidth(canvas.width);
            setResizeHeight(canvas.height);
            setKeepAspect(true);
            setAdjustments(DEFAULT_ADJUSTMENTS);
            setCropMode(false);
            setCropRect(DEFAULT_CROP_RECT);
            setOp({ phase: "idle" });
        } catch (e) {
            console.error(e);
            toast.error(e instanceof Error ? e.message : "Could not load that image.");
        }
    };

    const busy = op.phase === "processing" || op.phase === "loading";
    const shouldUseWorker = (canvas: HTMLCanvasElement) => canvas.width * canvas.height >= IMAGE_PIXEL_WORKER_THRESHOLD;

    const runOp = async (label: string, work: (signal: AbortSignal) => Promise<void>) => {
        abortRef.current?.abort();
        const controller = new AbortController();
        abortRef.current = controller;
        opStartedAt.current = Date.now();
        setElapsedMs(0);
        setOp({ phase: "processing", progress: 0, message: label });
        try {
            await work(controller.signal);
            setOp({ phase: "idle" });
        } catch (e) {
            if (e instanceof WorkerCancelledError || controller.signal.aborted) {
                setOp({ phase: "cancelled", message: "Cancelled." });
                return;
            }
            const message = e instanceof Error ? e.message : "That operation failed.";
            setOp({ phase: "failed", error: message });
            toast.error(message);
        } finally {
            if (abortRef.current === controller) abortRef.current = null;
        }
    };

    const commitCanvas = (next: HTMLCanvasElement) => {
        setWorkingCanvas(next);
        setResizeWidth(next.width);
        setResizeHeight(next.height);
    };

    const handleToggleCrop = () => {
        setCropRect(DEFAULT_CROP_RECT);
        setCropMode((v) => !v);
    };

    const handleApplyCrop = () => {
        if (!workingCanvas) return;
        const source = workingCanvas;
        if (!shouldUseWorker(source)) {
            commitCanvas(cropCanvas(source, cropRect));
            setCropMode(false);
            return;
        }
        void runOp("Cropping…", async (signal) => {
            const result = await processImage(
                { op: "crop", width: source.width, height: source.height, pixels: copyCanvasPixels(source), rect: cropRect },
                { signal, onProgress: (info) => setOp({ phase: "processing", progress: info.progress, message: info.message ?? "Cropping…" }) }
            );
            commitCanvas(canvasFromPixels(result.width, result.height, result.pixels));
            setCropMode(false);
        });
    };

    const handleRotate = (clockwise: boolean) => {
        if (!workingCanvas) return;
        const source = workingCanvas;
        if (!shouldUseWorker(source)) {
            commitCanvas(rotateCanvas90(source, clockwise));
            return;
        }
        void runOp("Rotating…", async (signal) => {
            const result = await processImage(
                { op: "rotate90", width: source.width, height: source.height, pixels: copyCanvasPixels(source), clockwise },
                { signal, onProgress: (info) => setOp({ phase: "processing", progress: info.progress, message: info.message ?? "Rotating…" }) }
            );
            commitCanvas(canvasFromPixels(result.width, result.height, result.pixels));
        });
    };

    const handleFlip = (horizontal: boolean) => {
        if (!workingCanvas) return;
        const source = workingCanvas;
        if (!shouldUseWorker(source)) {
            commitCanvas(flipCanvas(source, horizontal));
            return;
        }
        void runOp("Flipping…", async (signal) => {
            const result = await processImage(
                { op: "flip", width: source.width, height: source.height, pixels: copyCanvasPixels(source), horizontal },
                { signal, onProgress: (info) => setOp({ phase: "processing", progress: info.progress, message: info.message ?? "Flipping…" }) }
            );
            commitCanvas(canvasFromPixels(result.width, result.height, result.pixels));
        });
    };

    const handleResizeWidthChange = (v: number) => {
        setResizeWidth(v);
        if (keepAspect && workingCanvas) {
            setResizeHeight(Math.round((v * workingCanvas.height) / workingCanvas.width));
        }
    };

    const handleResizeHeightChange = (v: number) => {
        setResizeHeight(v);
        if (keepAspect && workingCanvas) {
            setResizeWidth(Math.round((v * workingCanvas.width) / workingCanvas.height));
        }
    };

    const handleApplyResize = () => {
        if (!workingCanvas) return;
        const source = workingCanvas;
        const targetPixels = Math.max(1, resizeWidth) * Math.max(1, resizeHeight);
        if (!shouldUseWorker(source) && targetPixels < IMAGE_PIXEL_WORKER_THRESHOLD) {
            commitCanvas(resizeCanvas(source, resizeWidth, resizeHeight));
            return;
        }
        void runOp("Resizing…", async (signal) => {
            const result = await processImage(
                {
                    op: "resize",
                    width: source.width,
                    height: source.height,
                    pixels: copyCanvasPixels(source),
                    targetWidth: resizeWidth,
                    targetHeight: resizeHeight,
                },
                { signal, onProgress: (info) => setOp({ phase: "processing", progress: info.progress, message: info.message ?? "Resizing…" }) }
            );
            commitCanvas(canvasFromPixels(result.width, result.height, result.pixels));
        });
    };

    const handleResetAdjustments = () => setAdjustments(DEFAULT_ADJUSTMENTS);

    const handleResetAll = () => {
        if (!originalCanvas) return;
        commitCanvas(cloneCanvas(originalCanvas));
        setAdjustments(DEFAULT_ADJUSTMENTS);
        setCropMode(false);
        setCropRect(DEFAULT_CROP_RECT);
    };

    const handleExport = async () => {
        if (!workingCanvas) return;
        const source = workingCanvas;
        const filter = buildCanvasFilter(adjustments);
        await runOp("Exporting…", async (signal) => {
            let blob: Blob;
            if (shouldUseWorker(source)) {
                const result = await processImage(
                    {
                        op: "export",
                        width: source.width,
                        height: source.height,
                        pixels: copyCanvasPixels(source),
                        adjustments,
                        filter,
                        format: exportFormat,
                        quality: exportQuality,
                    },
                    { signal, onProgress: (info) => setOp({ phase: "processing", progress: info.progress, message: info.message ?? "Exporting…" }) }
                );
                if (result.encoded && result.mimeType) {
                    blob = blobFromEncoded(result.encoded, result.mimeType);
                } else {
                    blob = await exportCanvas(canvasFromPixels(result.width, result.height, result.pixels), exportFormat, exportQuality);
                }
            } else {
                const filtered = renderWithFilter(source, filter);
                blob = await exportCanvas(filtered, exportFormat, exportQuality);
            }
            downloadBlob(blob, withExtension(fileName, exportFormat === "png" ? "png" : "jpg"));
            toast.success("Image exported.");
        });
    };

    if (!workingCanvas) {
        return (
            <div className="flex h-full w-full items-center justify-center bg-background p-6">
                <FileDropZone
                    accept="image/*"
                    label="Drop an image here, or click to upload"
                    description="Crop, resize, and adjust — everything stays in your browser."
                    icon={<ImageIcon className="size-8 text-muted-foreground" />}
                    warnBytes={IMAGE_SIZE_WARN_BYTES}
                    onFile={loadFile}
                />
            </div>
        );
    }

    return (
        <div className="flex h-full w-full flex-col bg-background">
            <div className="min-h-0 min-w-0 flex-1">
                <div className="flex h-full min-h-0 min-w-0 flex-col md:flex-row">
                    <div className="h-64 shrink-0 border-b md:h-full md:w-[320px] md:border-b-0 md:border-r">
                        <AdjustmentControls
                            cropMode={cropMode}
                            onToggleCrop={handleToggleCrop}
                            onApplyCrop={handleApplyCrop}
                            resizeWidth={resizeWidth}
                            resizeHeight={resizeHeight}
                            keepAspect={keepAspect}
                            onKeepAspectChange={setKeepAspect}
                            onResizeWidthChange={handleResizeWidthChange}
                            onResizeHeightChange={handleResizeHeightChange}
                            onApplyResize={handleApplyResize}
                            onRotate={handleRotate}
                            onFlip={handleFlip}
                            adjustments={adjustments}
                            onAdjustmentsChange={(patch) => setAdjustments((prev) => ({ ...prev, ...patch }))}
                            onResetAdjustments={handleResetAdjustments}
                            onResetAll={handleResetAll}
                            exportFormat={exportFormat}
                            onExportFormatChange={setExportFormat}
                            exportQuality={exportQuality}
                            onExportQualityChange={setExportQuality}
                            onExport={handleExport}
                            disabled={busy}
                        />
                    </div>

                    <div className="flex min-h-0 min-w-0 flex-1 flex-col">
                        <div className="flex h-11 shrink-0 items-center justify-between border-b bg-muted/10 px-4">
                            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                                Preview · {workingCanvas.width}×{workingCanvas.height}
                                {fileMeta ? ` · ${formatBytes(fileMeta.size)}` : ""}
                            </span>
                            <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 gap-1.5 px-2 text-[10px] font-semibold"
                                onClick={() => {
                                    abortRef.current?.abort();
                                    setOriginalCanvas(null);
                                    setWorkingCanvas(null);
                                    setFileMeta(null);
                                    setOp({ phase: "idle" });
                                }}
                            >
                                <X className="size-3" /> New file
                            </Button>
                        </div>
                        {op.phase !== "idle" && (
                            <div className="border-b px-4 py-2">
                                <OperationStatus
                                    phase={op.phase}
                                    progress={op.progress}
                                    message={op.message}
                                    error={op.error}
                                    elapsedMs={busy ? elapsedMs : undefined}
                                    onCancel={busy ? () => abortRef.current?.abort() : undefined}
                                    onRetry={op.phase === "failed" ? handleExport : undefined}
                                />
                            </div>
                        )}
                        <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto p-6">
                            <div className="relative inline-block max-h-full max-w-full">
                                <canvas
                                    ref={previewCanvasRef}
                                    className="max-h-full max-w-full rounded-lg"
                                    style={{ display: "block", aspectRatio: `${workingCanvas.width} / ${workingCanvas.height}` }}
                                />
                                {cropMode && <CropOverlay rect={cropRect} onChange={setCropRect} />}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
