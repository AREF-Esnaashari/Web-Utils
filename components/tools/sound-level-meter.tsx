"use client";

import { useEffect, useRef, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const LEVELS: [number, string][] = [[30, "Whisper"], [50, "Quiet office"], [60, "Conversation"], [70, "Vacuum cleaner"], [85, "Heavy traffic (hearing risk with long exposure)"], [100, "Motorbike, concert"], [120, "Pain threshold"]];

export function SoundLevelMeterPage() {
    const [on, setOn] = useState(false);
    const [db, setDb] = useState(0);
    const [stats, setStats] = useState({ min: Infinity, max: 0, avg: 0 });
    const [offset, setOffset] = useState(94);
    const [error, setError] = useState<string | null>(null);
    const stopRef = useRef<() => void>(() => {});
    const canvas = useRef<HTMLCanvasElement>(null);
    const history = useRef<number[]>([]);

    const start = async () => {
        setError(null);
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
            const ctx = new AudioContext();
            const an = ctx.createAnalyser();
            an.fftSize = 2048;
            ctx.createMediaStreamSource(stream).connect(an);
            const buf = new Float32Array(an.fftSize);
            let raf = 0, sum = 0, n = 0, min = Infinity, max = 0;
            const tick = () => {
                an.getFloatTimeDomainData(buf);
                let s = 0;
                for (const v of buf) s += v * v;
                const dbfs = 10 * Math.log10(s / buf.length + 1e-12);
                const level = Math.max(0, dbfs + offset);
                sum += level;
                n++;
                min = Math.min(min, level);
                max = Math.max(max, level);
                setDb(level);
                setStats({ min, max, avg: sum / n });
                history.current = [...history.current.slice(-299), level];
                const c = canvas.current;
                if (c) {
                    const g = c.getContext("2d")!;
                    g.clearRect(0, 0, c.width, c.height);
                    g.strokeStyle = "#2563eb";
                    g.lineWidth = 2;
                    g.beginPath();
                    history.current.forEach((v, i) => g[i ? "lineTo" : "moveTo"]((i / 300) * c.width, c.height - (Math.min(120, v) / 120) * c.height));
                    g.stroke();
                }
                raf = requestAnimationFrame(tick);
            };
            tick();
            stopRef.current = () => {
                cancelAnimationFrame(raf);
                stream.getTracks().forEach((t) => t.stop());
                void ctx.close();
            };
            setOn(true);
        } catch {
            setError("Microphone access was blocked. Allow it in the browser's site settings and try again.");
        }
    };

    useEffect(() => () => stopRef.current(), []);
    const label = [...LEVELS].reverse().find(([v]) => db >= v)?.[1] ?? "Very quiet";

    return (
        <ToolFrame name="Sound Level Meter" description="Measure noise with your microphone and see the level in decibels.">
            <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                    {on ? (
                        <Button type="button" variant="outline" onClick={() => (stopRef.current(), setOn(false))}>
                            Stop
                        </Button>
                    ) : (
                        <Button type="button" onClick={() => void start()}>
                            Start measuring
                        </Button>
                    )}
                </div>
                {error ? <p className="text-sm text-destructive" role="alert">{error}</p> : null}
                <div className="rounded-md border p-6 text-center" aria-live="polite">
                    <div className="text-6xl font-semibold tabular-nums">{on ? db.toFixed(0) : "--"}</div>
                    <div className="text-sm text-muted-foreground">dB (approximate) · {on ? label : "not measuring"}</div>
                    <div className="mt-3 h-3 overflow-hidden rounded bg-muted">
                        <div className="h-full transition-[width]" style={{ width: `${Math.min(100, (db / 120) * 100)}%`, background: db > 85 ? "#dc2626" : db > 70 ? "#d97706" : "#16a34a" }} />
                    </div>
                </div>
                <div className="grid grid-cols-3 gap-3 text-center text-sm">
                    {[["Min", stats.min], ["Average", stats.avg], ["Max", stats.max]].map(([k, v]) => (
                        <div key={k as string} className="rounded-md border p-2">
                            <div className="text-lg font-medium tabular-nums">{Number.isFinite(v as number) && on ? (v as number).toFixed(0) : "--"}</div>
                            <div className="text-muted-foreground">{k}</div>
                        </div>
                    ))}
                </div>
                <canvas ref={canvas} width={900} height={160} className="h-32 w-full rounded-md border" aria-label="Level over time" />
                <div className="space-y-1">
                    <Label htmlFor="slm-cal">Calibration offset: {offset} dB</Label>
                    <input id="slm-cal" type="range" min={70} max={120} value={offset} onChange={(e) => setOffset(Number(e.target.value))} className="w-full" />
                    <p className="text-xs text-muted-foreground">Phone and laptop microphones are not calibrated, so readings are estimates. Adjust the offset to match a reference meter.</p>
                </div>
            </div>
        </ToolFrame>
    );
}
