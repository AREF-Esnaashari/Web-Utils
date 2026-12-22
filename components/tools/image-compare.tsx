"use client";

import { useEffect, useRef, useState } from "react";
import { FileDropZone } from "@/components/tool-kit/file-drop-zone";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

type Mode = "slider" | "side" | "difference" | "blink";

export function ImageComparePage() {
    const [a, setA] = useState<File | null>(null);
    const [b, setB] = useState<File | null>(null);
    const [ua, setUa] = useState<string | null>(null);
    const [ub, setUb] = useState<string | null>(null);
    const [mode, setMode] = useState<Mode>("slider");
    const [pos, setPos] = useState(50);
    const [blink, setBlink] = useState(false);
    const [diff, setDiff] = useState<string | null>(null);
    const canvas = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (!a) return;
        const u = URL.createObjectURL(a);
        setUa(u);
        return () => URL.revokeObjectURL(u);
    }, [a]);
    useEffect(() => {
        if (!b) return;
        const u = URL.createObjectURL(b);
        setUb(u);
        return () => URL.revokeObjectURL(u);
    }, [b]);
    useEffect(() => {
        if (mode !== "blink") return;
        const t = setInterval(() => setBlink((x) => !x), 600);
        return () => clearInterval(t);
    }, [mode]);

    useEffect(() => {
        if (mode !== "difference" || !a || !b) return;
        let cancelled = false;
        void (async () => {
            const [ia, ib] = await Promise.all([createImageBitmap(a), createImageBitmap(b)]);
            const w = ia.width, h = ia.height;
            const c = canvas.current;
            if (!c || cancelled) return;
            c.width = w;
            c.height = h;
            const ctx = c.getContext("2d")!;
            ctx.drawImage(ia, 0, 0);
            const da = ctx.getImageData(0, 0, w, h);
            ctx.clearRect(0, 0, w, h);
            ctx.drawImage(ib, 0, 0, w, h);
            const db = ctx.getImageData(0, 0, w, h);
            let changed = 0;
            for (let i = 0; i < da.data.length; i += 4) {
                const d = Math.max(Math.abs(da.data[i] - db.data[i]), Math.abs(da.data[i + 1] - db.data[i + 1]), Math.abs(da.data[i + 2] - db.data[i + 2]));
                if (d > 16) changed++;
                const v = Math.min(255, d * 4);
                da.data.set(d > 16 ? [255, 255 - v, 255 - v, 255] : [da.data[i] * 0.25 + 190, da.data[i + 1] * 0.25 + 190, da.data[i + 2] * 0.25 + 190, 255], i);
            }
            ctx.putImageData(da, 0, 0);
            setDiff(`${((changed / (w * h)) * 100).toFixed(2)}% of pixels differ noticeably${ib.width !== w || ib.height !== h ? ` (second image scaled from ${ib.width} × ${ib.height} to ${w} × ${h})` : ""}.`);
            ia.close();
            ib.close();
        })();
        return () => {
            cancelled = true;
        };
    }, [mode, a, b]);

    return (
        <ToolFrame name="Image Compare" description="Compare two images with a slider, side by side, blinking or a difference map.">
            <div className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                    <FileDropZone accept="image/*" label={a ? `Before: ${a.name}` : "Drop the first image"} description="Before / original" onFile={setA} />
                    <FileDropZone accept="image/*" label={b ? `After: ${b.name}` : "Drop the second image"} description="After / changed" onFile={setB} />
                </div>
                {ua && ub ? (
                    <>
                        <div className="flex flex-wrap gap-2" role="group" aria-label="Comparison mode">
                            {(["slider", "side", "blink", "difference"] as Mode[]).map((m) => (
                                <Button key={m} type="button" size="sm" variant={mode === m ? "default" : "outline"} aria-pressed={mode === m} onClick={() => setMode(m)}>
                                    {{ slider: "Slider", side: "Side by side", blink: "Blink", difference: "Difference" }[m]}
                                </Button>
                            ))}
                        </div>
                        {mode === "slider" ? (
                            <div className="space-y-2">
                                <div className="relative overflow-hidden rounded-md border">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={ub} alt="After" className="block w-full" />
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={ua} alt="Before" className="absolute inset-0 block h-full w-full object-fill" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
                                    <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow" style={{ left: `${pos}%` }} />
                                </div>
                                <Label htmlFor="cmp-pos" className="sr-only">
                                    Slider position
                                </Label>
                                <input id="cmp-pos" type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} className="w-full" />
                            </div>
                        ) : mode === "side" ? (
                            <div className="grid gap-2 sm:grid-cols-2">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={ua} alt="Before" className="w-full rounded-md border" />
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={ub} alt="After" className="w-full rounded-md border" />
                            </div>
                        ) : mode === "blink" ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={blink ? ub : ua} alt={blink ? "After" : "Before"} className="w-full rounded-md border" />
                        ) : (
                            <div className="space-y-2">
                                <canvas ref={canvas} className="h-auto w-full rounded-md border" aria-label="Difference map" />
                                <p className="text-sm text-muted-foreground" role="status">{diff}</p>
                            </div>
                        )}
                    </>
                ) : null}
            </div>
        </ToolFrame>
    );
}
