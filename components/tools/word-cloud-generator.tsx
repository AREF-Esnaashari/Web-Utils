"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { downloadBytes } from "@/lib/download";
import { wordFrequencies } from "@/lib/interactive-helpers";

const SCHEMES: Record<string, string[]> = {
    vivid: ["#2563eb", "#db2777", "#16a34a", "#d97706", "#7c3aed", "#0891b2"],
    ocean: ["#0c4a6e", "#0369a1", "#0284c7", "#0ea5e9", "#38bdf8"],
    warm: ["#7c2d12", "#c2410c", "#ea580c", "#f59e0b", "#b45309"],
    mono: ["#111827", "#374151", "#4b5563", "#6b7280"],
};

export function WordCloudGeneratorPage() {
    const id = useId();
    const [text, setText] = useState("Paste any text here: a speech, an article, survey answers or product reviews. The most frequent words appear largest in the cloud, so you can see the main themes at a glance. Common words such as the, and or of are skipped.");
    const [limit, setLimit] = useState("80");
    const [scheme, setScheme] = useState("vivid");
    const [shape, setShape] = useState("ellipse");
    const [exclude, setExclude] = useState("");
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const words = useMemo(() => wordFrequencies(text, { limit: Number(limit) || 80, extraStop: exclude.split(/[\s,]+/).filter(Boolean) }), [text, limit, exclude]);

    useEffect(() => {
        const c = canvasRef.current;
        if (!c) return;
        const W = 1200, H = shape === "wide" ? 600 : 900;
        c.width = W;
        c.height = H;
        const ctx = c.getContext("2d")!;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, W, H);
        if (!words.length) return;
        const max = words[0][1], min = words[words.length - 1][1];
        const placed: { x: number; y: number; w: number; h: number }[] = [];
        const colors = SCHEMES[scheme];
        words.forEach(([word, count], i) => {
            const t = max === min ? 1 : (count - min) / (max - min);
            const size = Math.round(18 + Math.sqrt(t) * (shape === "wide" ? 90 : 120));
            ctx.font = `700 ${size}px system-ui, sans-serif`;
            const w = ctx.measureText(word).width, h = size * 0.95;
            const vertical = i % 5 === 3 && size < 70;
            const bw = vertical ? h : w, bh = vertical ? w : h;
            for (let a = 0, r = 0; r < Math.max(W, H); a += 0.35, r = 4 * a) {
                const x = W / 2 + r * Math.cos(a) * (shape === "square" ? 1 : W / H) - bw / 2;
                const y = H / 2 + r * Math.sin(a) - bh / 2;
                if (x < 4 || y < 4 || x + bw > W - 4 || y + bh > H - 4) continue;
                if (placed.some((p) => x < p.x + p.w + 2 && x + bw + 2 > p.x && y < p.y + p.h + 2 && y + bh + 2 > p.y)) continue;
                placed.push({ x, y, w: bw, h: bh });
                ctx.save();
                ctx.fillStyle = colors[i % colors.length];
                ctx.textBaseline = "middle";
                ctx.textAlign = "center";
                ctx.translate(x + bw / 2, y + bh / 2);
                if (vertical) ctx.rotate(-Math.PI / 2);
                ctx.fillText(word, 0, size * 0.04);
                ctx.restore();
                break;
            }
        });
    }, [words, scheme, shape]);

    const save = () => canvasRef.current?.toBlob((b) => b && void b.arrayBuffer().then((buf) => downloadBytes(new Uint8Array(buf), "word-cloud.png", "image/png")));

    return (
        <ToolFrame name="Word Cloud Generator" description="Turn text into a word cloud where frequent words are bigger, and download it as PNG.">
            <div className="space-y-4">
                <div className="space-y-1">
                    <Label htmlFor={`${id}-t`}>Text</Label>
                    <Textarea id={`${id}-t`} rows={6} value={text} onChange={(e) => setText(e.target.value)} />
                </div>
                <div className="grid gap-3 sm:grid-cols-4">
                    <div className="space-y-1">
                        <Label htmlFor={`${id}-n`}>Words</Label>
                        <input id={`${id}-n`} type="number" min={5} max={200} className="block w-full rounded-md border bg-background p-2 text-sm" value={limit} onChange={(e) => setLimit(e.target.value)} />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor={`${id}-c`}>Colours</Label>
                        <select id={`${id}-c`} className="block w-full rounded-md border bg-background p-2 text-sm" value={scheme} onChange={(e) => setScheme(e.target.value)}>
                            {Object.keys(SCHEMES).map((k) => (
                                <option key={k} value={k}>
                                    {k[0].toUpperCase() + k.slice(1)}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor={`${id}-s`}>Shape</Label>
                        <select id={`${id}-s`} className="block w-full rounded-md border bg-background p-2 text-sm" value={shape} onChange={(e) => setShape(e.target.value)}>
                            <option value="ellipse">Ellipse</option>
                            <option value="square">Round</option>
                            <option value="wide">Wide banner</option>
                        </select>
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor={`${id}-x`}>Skip words</Label>
                        <input id={`${id}-x`} className="block w-full rounded-md border bg-background p-2 text-sm" placeholder="e.g. also, said" value={exclude} onChange={(e) => setExclude(e.target.value)} />
                    </div>
                </div>
                <canvas ref={canvasRef} className="h-auto w-full rounded-md border" aria-label="Word cloud" />
                <div className="flex flex-wrap items-center gap-3">
                    <Button type="button" onClick={save} disabled={!words.length}>
                        Download PNG
                    </Button>
                    <span className="text-sm text-muted-foreground">Top words: {words.slice(0, 8).map(([w, n]) => `${w} (${n})`).join(", ") || "none"}</span>
                </div>
            </div>
        </ToolFrame>
    );
}
