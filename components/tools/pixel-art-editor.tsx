"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { downloadBytes } from "@/lib/download";

const PALETTE = ["#000000", "#ffffff", "#7f7f7f", "#c3c3c3", "#880015", "#ed1c24", "#ff7f27", "#fff200", "#22b14c", "#00a2e8", "#3f48cc", "#a349a4", "#b97a57", "#ffaec9", "#b5e61d", "#99d9ea"];
type Tool = "pen" | "eraser" | "fill" | "pick";

export function PixelArtEditorPage() {
    const [size, setSize] = useState(16);
    const [pixels, setPixels] = useState<string[]>(() => new Array(256).fill(""));
    const [color, setColor] = useState("#000000");
    const [tool, setTool] = useState<Tool>("pen");
    const [grid, setGrid] = useState(true);
    const [history, setHistory] = useState<string[][]>([]);
    const drawing = useRef(false);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const cell = Math.floor(480 / size);

    useEffect(() => {
        const c = canvasRef.current;
        if (!c) return;
        c.width = c.height = cell * size;
        const ctx = c.getContext("2d")!;
        ctx.clearRect(0, 0, c.width, c.height);
        pixels.forEach((p, i) => {
            const x = (i % size) * cell, y = Math.floor(i / size) * cell;
            ctx.fillStyle = p || (((i % size) + Math.floor(i / size)) % 2 ? "#e5e7eb" : "#f3f4f6");
            ctx.fillRect(x, y, cell, cell);
        });
        if (grid) {
            ctx.strokeStyle = "rgba(0,0,0,0.12)";
            for (let k = 0; k <= size; k++) {
                ctx.beginPath();
                ctx.moveTo(k * cell + 0.5, 0);
                ctx.lineTo(k * cell + 0.5, size * cell);
                ctx.moveTo(0, k * cell + 0.5);
                ctx.lineTo(size * cell, k * cell + 0.5);
                ctx.stroke();
            }
        }
    }, [pixels, size, cell, grid]);

    const apply = useCallback(
        (i: number, first: boolean) => {
            setPixels((cur) => {
                if (first) setHistory((h) => [...h.slice(-49), cur]);
                if (tool === "pick") {
                    if (cur[i]) setColor(cur[i]);
                    return cur;
                }
                const next = cur.slice();
                if (tool === "fill") {
                    const target = cur[i];
                    const value = color;
                    if (target === value) return cur;
                    const stack = [i];
                    while (stack.length) {
                        const k = stack.pop()!;
                        if (next[k] !== target) continue;
                        next[k] = value;
                        const x = k % size;
                        if (x > 0) stack.push(k - 1);
                        if (x < size - 1) stack.push(k + 1);
                        if (k >= size) stack.push(k - size);
                        if (k < size * size - size) stack.push(k + size);
                    }
                    return next;
                }
                next[i] = tool === "eraser" ? "" : color;
                return next;
            });
        },
        [tool, color, size],
    );

    const indexAt = (e: React.PointerEvent<HTMLCanvasElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        const x = Math.floor(((e.clientX - r.left) / r.width) * size), y = Math.floor(((e.clientY - r.top) / r.height) * size);
        return x >= 0 && y >= 0 && x < size && y < size ? y * size + x : -1;
    };

    const exportPng = (scale: number) => {
        const c = document.createElement("canvas");
        c.width = c.height = size * scale;
        const ctx = c.getContext("2d")!;
        pixels.forEach((p, i) => {
            if (!p) return;
            ctx.fillStyle = p;
            ctx.fillRect((i % size) * scale, Math.floor(i / size) * scale, scale, scale);
        });
        c.toBlob((b) => b && void b.arrayBuffer().then((buf) => downloadBytes(new Uint8Array(buf), `pixel-art-${size}x${size}@${scale}x.png`, "image/png")));
    };

    return (
        <ToolFrame name="Pixel Art Editor" description="Draw pixel art on a grid with pen, fill and eyedropper, and export a crisp PNG.">
            <div className="flex flex-wrap gap-6">
                <canvas
                    ref={canvasRef}
                    className="aspect-square w-full max-w-[480px] touch-none rounded-md border [image-rendering:pixelated]"
                    aria-label="Pixel canvas"
                    onPointerDown={(e) => {
                        drawing.current = true;
                        e.currentTarget.setPointerCapture(e.pointerId);
                        const i = indexAt(e);
                        if (i >= 0) apply(i, true);
                    }}
                    onPointerMove={(e) => {
                        if (!drawing.current || tool === "fill" || tool === "pick") return;
                        const i = indexAt(e);
                        if (i >= 0) apply(i, false);
                    }}
                    onPointerUp={() => (drawing.current = false)}
                />
                <div className="min-w-56 flex-1 space-y-4">
                    <div className="flex flex-wrap gap-2" role="group" aria-label="Tool">
                        {(["pen", "eraser", "fill", "pick"] as Tool[]).map((t) => (
                            <Button key={t} type="button" size="sm" variant={tool === t ? "default" : "outline"} aria-pressed={tool === t} onClick={() => setTool(t)}>
                                {{ pen: "Pen", eraser: "Eraser", fill: "Fill", pick: "Eyedropper" }[t]}
                            </Button>
                        ))}
                    </div>
                    <div className="grid grid-cols-8 gap-1" role="group" aria-label="Palette">
                        {PALETTE.map((p) => (
                            <button key={p} type="button" aria-label={p} aria-pressed={color === p} className="h-7 rounded border-2" style={{ background: p, borderColor: color === p ? "#2563eb" : "transparent" }} onClick={() => setColor(p)} />
                        ))}
                    </div>
                    <div className="flex items-center gap-2">
                        <Label htmlFor="px-color">Custom colour</Label>
                        <input id="px-color" type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-8 w-12 rounded border" />
                    </div>
                    <div className="flex items-center gap-2">
                        <Label htmlFor="px-size">Canvas</Label>
                        <select
                            id="px-size"
                            className="rounded-md border bg-background p-1.5 text-sm"
                            value={size}
                            onChange={(e) => {
                                const n = Number(e.target.value);
                                setSize(n);
                                setPixels(new Array(n * n).fill(""));
                                setHistory([]);
                            }}
                        >
                            {[8, 16, 24, 32, 48, 64].map((n) => (
                                <option key={n} value={n}>
                                    {n} × {n}
                                </option>
                            ))}
                        </select>
                        <label className="flex items-center gap-1 text-sm">
                            <input type="checkbox" checked={grid} onChange={(e) => setGrid(e.target.checked)} /> Grid
                        </label>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button type="button" variant="outline" size="sm" disabled={!history.length} onClick={() => setHistory((h) => (setPixels(h[h.length - 1]), h.slice(0, -1)))}>
                            Undo
                        </Button>
                        <Button type="button" variant="outline" size="sm" onClick={() => (setHistory((h) => [...h, pixels]), setPixels(new Array(size * size).fill("")))}>
                            Clear
                        </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {[1, 8, 16].map((s) => (
                            <Button key={s} type="button" size="sm" onClick={() => exportPng(s)}>
                                PNG {s}×
                            </Button>
                        ))}
                    </div>
                </div>
            </div>
        </ToolFrame>
    );
}
