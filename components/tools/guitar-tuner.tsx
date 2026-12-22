"use client";

import { useEffect, useRef, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { detectPitch, nearestString, noteFor, TUNINGS } from "@/lib/interactive-helpers";

export function GuitarTunerPage() {
    const [on, setOn] = useState(false);
    const [tuning, setTuning] = useState("standard");
    const [hz, setHz] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);
    const stop = useRef<() => void>(() => {});
    const smooth = useRef<number[]>([]);
    const refCtx = useRef<AudioContext | null>(null);

    const start = async () => {
        setError(null);
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
            const ctx = new AudioContext();
            const an = ctx.createAnalyser();
            an.fftSize = 4096;
            ctx.createMediaStreamSource(stream).connect(an);
            const buf = new Float32Array(an.fftSize);
            let raf = 0, last = 0;
            const tick = (t: number) => {
                if (t - last > 60) {
                    last = t;
                    an.getFloatTimeDomainData(buf);
                    const p = detectPitch(buf, ctx.sampleRate, 35, 1200);
                    if (p) {
                        smooth.current = [...smooth.current.slice(-4), p];
                        const sorted = [...smooth.current].sort((a, b) => a - b);
                        setHz(sorted[Math.floor(sorted.length / 2)]);
                    }
                }
                raf = requestAnimationFrame(tick);
            };
            raf = requestAnimationFrame(tick);
            stop.current = () => {
                cancelAnimationFrame(raf);
                stream.getTracks().forEach((x) => x.stop());
                void ctx.close();
            };
            setOn(true);
        } catch {
            setError("Microphone access was blocked. Allow it in the browser's site settings and try again.");
        }
    };

    const reference = (f: number) => {
        refCtx.current ??= new AudioContext();
        const c = refCtx.current, o = c.createOscillator(), g = c.createGain();
        o.type = "triangle";
        o.frequency.value = f;
        g.gain.setValueAtTime(0.25, c.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 2);
        o.connect(g).connect(c.destination);
        o.start();
        o.stop(c.currentTime + 2);
    };

    useEffect(() => () => (stop.current(), void refCtx.current?.close()), []);

    const near = hz ? nearestString(hz, tuning) : null;
    const note = hz ? noteFor(hz) : null;
    const cents = near ? Math.max(-50, Math.min(50, near.cents)) : 0;
    const inTune = near && Math.abs(near.cents) <= 5;

    return (
        <ToolFrame name="Guitar Tuner" description="Tune guitar, bass or ukulele with your microphone, or play reference notes.">
            <div className="space-y-4">
                <div className="flex flex-wrap items-end gap-3">
                    <div className="space-y-1">
                        <Label htmlFor="gt-tuning">Tuning</Label>
                        <select id="gt-tuning" className="rounded-md border bg-background p-2 text-sm" value={tuning} onChange={(e) => setTuning(e.target.value)}>
                            {Object.entries(TUNINGS).map(([k, t]) => (
                                <option key={k} value={k}>
                                    {t.label}
                                </option>
                            ))}
                        </select>
                    </div>
                    {on ? (
                        <Button type="button" variant="outline" onClick={() => (stop.current(), setOn(false), setHz(null))}>
                            Stop
                        </Button>
                    ) : (
                        <Button type="button" onClick={() => void start()}>
                            Start tuning
                        </Button>
                    )}
                </div>
                {error ? <p className="text-sm text-destructive" role="alert">{error}</p> : null}
                <div className="rounded-md border p-6 text-center" aria-live="polite">
                    <div className={`text-6xl font-bold ${inTune ? "text-green-600" : ""}`}>{near ? near.note.replace(/\d/, "") : "—"}</div>
                    <div className="text-sm text-muted-foreground">{hz ? `${hz.toFixed(1)} Hz · nearest note ${note!.name}${note!.octave} · string ${near!.note}` : on ? "Play one string" : "Press Start and allow the microphone"}</div>
                    <div className="relative mx-auto mt-5 h-8 max-w-md rounded bg-muted">
                        <div className="absolute left-1/2 top-0 h-full w-0.5 bg-foreground/40" />
                        {near ? <div className={`absolute top-0 h-full w-1.5 rounded ${inTune ? "bg-green-600" : "bg-amber-500"}`} style={{ left: `calc(${50 + cents}% - 3px)` }} /> : null}
                    </div>
                    <div className="mt-2 text-sm">{near ? (inTune ? "In tune" : near.cents < 0 ? `${-near.cents} cents flat: tighten` : `${near.cents} cents sharp: loosen`) : ""}</div>
                </div>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Reference notes">
                    {TUNINGS[tuning].notes.map(([n, f]) => (
                        <Button key={n} type="button" size="sm" variant={near?.note === n ? "default" : "outline"} onClick={() => reference(f)}>
                            ♪ {n}
                        </Button>
                    ))}
                </div>
            </div>
        </ToolFrame>
    );
}
