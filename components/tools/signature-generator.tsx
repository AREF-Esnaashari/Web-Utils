"use client";

import { useEffect, useRef, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { downloadBytes } from "@/lib/download";

const FONTS = ['"Brush Script MT", "Segoe Script", cursive', '"Lucida Handwriting", "Apple Chancery", cursive', '"Segoe Print", "Bradley Hand", cursive', 'Georgia, "Times New Roman", serif'];

export function SignatureGeneratorPage() {
    const canvas = useRef<HTMLCanvasElement>(null);
    const [mode, setMode] = useState<"draw" | "type">("draw");
    const [color, setColor] = useState("#1e3a8a");
    const [width, setWidth] = useState(3);
    const [name, setName] = useState("Alex Morgan");
    const [font, setFont] = useState(FONTS[0]);
    const [empty, setEmpty] = useState(true);
    const last = useRef<{ x: number; y: number } | null>(null);

    const clear = () => {
        const c = canvas.current!;
        c.getContext("2d")!.clearRect(0, 0, c.width, c.height);
        setEmpty(true);
    };

    useEffect(() => {
        if (mode !== "type") return;
        const c = canvas.current!;
        const ctx = c.getContext("2d")!;
        ctx.clearRect(0, 0, c.width, c.height);
        if (!name.trim()) return setEmpty(true);
        let size = 120;
        do ctx.font = `${size}px ${font}`;
        while (ctx.measureText(name).width > c.width - 80 && (size -= 4) > 20);
        ctx.fillStyle = color;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(name, c.width / 2, c.height / 2);
        setEmpty(false);
    }, [mode, name, font, color]);

    const point = (e: React.PointerEvent<HTMLCanvasElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        return { x: ((e.clientX - r.left) / r.width) * e.currentTarget.width, y: ((e.clientY - r.top) / r.height) * e.currentTarget.height };
    };

    const exportPng = () => {
        const c = canvas.current!;
        const ctx = c.getContext("2d")!;
        const d = ctx.getImageData(0, 0, c.width, c.height).data;
        let x0 = c.width, y0 = c.height, x1 = 0, y1 = 0;
        for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3] > 8) {
            x0 = Math.min(x0, x);
            y0 = Math.min(y0, y);
            x1 = Math.max(x1, x);
            y1 = Math.max(y1, y);
        }
        if (x1 <= x0) return;
        const pad = 12;
        const out = document.createElement("canvas");
        out.width = x1 - x0 + pad * 2;
        out.height = y1 - y0 + pad * 2;
        out.getContext("2d")!.drawImage(c, x0 - pad, y0 - pad, out.width, out.height, 0, 0, out.width, out.height);
        out.toBlob((b) => b && void b.arrayBuffer().then((buf) => downloadBytes(new Uint8Array(buf), "signature.png", "image/png")));
    };

    return (
        <ToolFrame name="Signature Generator" description="Draw or type your signature and download it as a transparent PNG for documents and PDFs.">
            <div className="space-y-4">
                <div className="flex flex-wrap items-end gap-3">
                    <div className="flex gap-1" role="group" aria-label="Mode">
                        <Button type="button" size="sm" variant={mode === "draw" ? "default" : "outline"} onClick={() => (setMode("draw"), clear())}>
                            Draw
                        </Button>
                        <Button type="button" size="sm" variant={mode === "type" ? "default" : "outline"} onClick={() => setMode("type")}>
                            Type
                        </Button>
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="sg-color">Ink</Label>
                        <input id="sg-color" type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-9 w-12 rounded border" />
                    </div>
                    {mode === "draw" ? (
                        <div className="space-y-1">
                            <Label htmlFor="sg-w">Pen {width}px</Label>
                            <input id="sg-w" type="range" min={1} max={10} value={width} onChange={(e) => setWidth(Number(e.target.value))} />
                        </div>
                    ) : (
                        <>
                            <div className="space-y-1">
                                <Label htmlFor="sg-name">Name</Label>
                                <input id="sg-name" className="rounded-md border bg-background p-2 text-sm" value={name} onChange={(e) => setName(e.target.value)} />
                            </div>
                            <div className="space-y-1">
                                <Label htmlFor="sg-font">Style</Label>
                                <select id="sg-font" className="rounded-md border bg-background p-2 text-sm" value={font} onChange={(e) => setFont(e.target.value)}>
                                    {FONTS.map((f, i) => (
                                        <option key={f} value={f}>
                                            Style {i + 1}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </>
                    )}
                </div>
                <canvas
                    ref={canvas}
                    width={1200}
                    height={360}
                    aria-label={mode === "draw" ? "Signature pad: draw with your mouse, pen or finger" : "Typed signature preview"}
                    className="h-auto w-full touch-none rounded-md border bg-white [background-image:linear-gradient(transparent_75%,#e5e7eb_75%,#e5e7eb_76%,transparent_76%)]"
                    onPointerDown={(e) => {
                        if (mode !== "draw") return;
                        e.currentTarget.setPointerCapture(e.pointerId);
                        last.current = point(e);
                    }}
                    onPointerMove={(e) => {
                        if (mode !== "draw" || !last.current) return;
                        const p = point(e);
                        const ctx = e.currentTarget.getContext("2d")!;
                        ctx.strokeStyle = color;
                        ctx.lineCap = ctx.lineJoin = "round";
                        ctx.lineWidth = width * (0.7 + 0.6 * (e.pressure || 0.5));
                        ctx.beginPath();
                        ctx.moveTo(last.current.x, last.current.y);
                        ctx.lineTo(p.x, p.y);
                        ctx.stroke();
                        last.current = p;
                        setEmpty(false);
                    }}
                    onPointerUp={() => (last.current = null)}
                />
                <div className="flex gap-2">
                    <Button type="button" onClick={exportPng} disabled={empty}>
                        Download PNG
                    </Button>
                    <Button type="button" variant="outline" onClick={() => (mode === "type" ? setName("") : clear())}>
                        Clear
                    </Button>
                </div>
                <p className="text-xs text-muted-foreground">The PNG has a transparent background and is cropped to the signature. Use it with Sign PDF.</p>
            </div>
        </ToolFrame>
    );
}
