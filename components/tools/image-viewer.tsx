"use client";

import { useEffect, useRef, useState } from "react";
import { FileDropZone } from "@/components/tool-kit/file-drop-zone";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";

export function ImageViewerPage() {
    const [files, setFiles] = useState<File[]>([]);
    const [index, setIndex] = useState(0);
    const [url, setUrl] = useState<string | null>(null);
    const [info, setInfo] = useState<{ w: number; h: number } | null>(null);
    const [zoom, setZoom] = useState(1);
    const [rotate, setRotate] = useState(0);
    const [flip, setFlip] = useState(false);
    const [pan, setPan] = useState({ x: 0, y: 0 });
    const [bg, setBg] = useState<"checker" | "dark" | "light">("checker");
    const drag = useRef<{ x: number; y: number } | null>(null);
    const file = files[index];

    useEffect(() => {
        if (!file) return;
        const u = URL.createObjectURL(file);
        setUrl(u);
        setZoom(1);
        setPan({ x: 0, y: 0 });
        setRotate(0);
        setFlip(false);
        return () => URL.revokeObjectURL(u);
    }, [file]);

    useEffect(() => {
        const key = (e: KeyboardEvent) => {
            if (!files.length) return;
            if (e.key === "ArrowRight") setIndex((i) => (i + 1) % files.length);
            if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + files.length) % files.length);
            if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(16, z * 1.25));
            if (e.key === "-") setZoom((z) => Math.max(0.05, z / 1.25));
            if (e.key === "0") {
                setZoom(1);
                setPan({ x: 0, y: 0 });
            }
            if (e.key.toLowerCase() === "r") setRotate((r) => (r + 90) % 360);
        };
        window.addEventListener("keydown", key);
        return () => window.removeEventListener("keydown", key);
    }, [files.length]);

    const bgStyle = bg === "checker" ? { backgroundImage: "repeating-conic-gradient(#8883 0 25%, transparent 0 50%)", backgroundSize: "20px 20px" } : { background: bg === "dark" ? "#111" : "#fff" };

    return (
        <ToolFrame name="Image Viewer" description="View images with zoom, pan, rotate and flip, and step through a folder of photos. Nothing is uploaded.">
            {!files.length ? (
                <FileDropZone accept="image/*" multiple label="Drop images here, or click to choose" description="Any image your browser can open, including SVG, WebP and AVIF." onFile={(f) => setFiles([f])} onFiles={(l) => (setFiles(l), setIndex(0))} />
            ) : (
                <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                        <Button type="button" size="sm" variant="outline" disabled={files.length < 2} onClick={() => setIndex((i) => (i - 1 + files.length) % files.length)}>
                            ← Previous
                        </Button>
                        <Button type="button" size="sm" variant="outline" disabled={files.length < 2} onClick={() => setIndex((i) => (i + 1) % files.length)}>
                            Next →
                        </Button>
                        <Button type="button" size="sm" variant="outline" onClick={() => setZoom((z) => Math.max(0.05, z / 1.25))}>
                            −
                        </Button>
                        <span className="w-14 text-center text-sm tabular-nums">{Math.round(zoom * 100)}%</span>
                        <Button type="button" size="sm" variant="outline" onClick={() => setZoom((z) => Math.min(16, z * 1.25))}>
                            +
                        </Button>
                        <Button type="button" size="sm" variant="outline" onClick={() => (setZoom(1), setPan({ x: 0, y: 0 }))}>
                            Fit
                        </Button>
                        <Button type="button" size="sm" variant="outline" onClick={() => setRotate((r) => (r + 90) % 360)}>
                            Rotate
                        </Button>
                        <Button type="button" size="sm" variant="outline" aria-pressed={flip} onClick={() => setFlip((f) => !f)}>
                            Flip
                        </Button>
                        <select aria-label="Background" className="rounded-md border bg-background p-1.5 text-sm" value={bg} onChange={(e) => setBg(e.target.value as typeof bg)}>
                            <option value="checker">Checkerboard</option>
                            <option value="dark">Dark</option>
                            <option value="light">Light</option>
                        </select>
                        <Button type="button" size="sm" variant="ghost" onClick={() => setFiles([])}>
                            Close
                        </Button>
                    </div>
                    <div
                        className="relative h-[60vh] cursor-grab touch-none overflow-hidden rounded-md border active:cursor-grabbing"
                        style={bgStyle}
                        onWheel={(e) => setZoom((z) => Math.max(0.05, Math.min(16, z * (e.deltaY < 0 ? 1.1 : 0.9))))}
                        onPointerDown={(e) => {
                            drag.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
                            e.currentTarget.setPointerCapture(e.pointerId);
                        }}
                        onPointerMove={(e) => drag.current && setPan({ x: e.clientX - drag.current.x, y: e.clientY - drag.current.y })}
                        onPointerUp={() => (drag.current = null)}
                    >
                        {url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                                src={url}
                                alt={file?.name ?? "Image"}
                                draggable={false}
                                onLoad={(e) => setInfo({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })}
                                className="absolute left-1/2 top-1/2 max-h-full max-w-full select-none"
                                style={{ transform: `translate(calc(-50% + ${pan.x}px), calc(-50% + ${pan.y}px)) scale(${zoom}) rotate(${rotate}deg) scaleX(${flip ? -1 : 1})`, imageRendering: zoom > 3 ? "pixelated" : "auto" }}
                            />
                        ) : null}
                    </div>
                    <p className="text-sm text-muted-foreground">
                        {index + 1} / {files.length} · {file?.name} · {info ? `${info.w} × ${info.h}` : ""} · {((file?.size ?? 0) / 1024).toFixed(0)} KB · {file?.type || "unknown type"}. Keys: ← → browse, + − zoom, 0 reset, R rotate.
                    </p>
                </div>
            )}
        </ToolFrame>
    );
}
