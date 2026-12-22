"use client";

import { useEffect, useRef, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const TRACKS = ["Kick", "Snare", "Clap", "Closed hat", "Open hat", "Tom"] as const;
type Track = (typeof TRACKS)[number];
const STEPS = 16;
const START: Record<Track, boolean[]> = {
    Kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0].map(Boolean),
    Snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0].map(Boolean),
    Clap: new Array(STEPS).fill(false),
    "Closed hat": [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0].map(Boolean),
    "Open hat": [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1].map(Boolean),
    Tom: new Array(STEPS).fill(false),
};

function noise(ctx: AudioContext): AudioBuffer {
    const b = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
}

function hit(ctx: AudioContext, out: AudioNode, track: Track, t: number, nb: AudioBuffer) {
    const g = ctx.createGain();
    g.connect(out);
    if (track === "Kick" || track === "Tom") {
        const o = ctx.createOscillator();
        const f = track === "Kick" ? 150 : 220;
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(track === "Kick" ? 40 : 90, t + 0.25);
        g.gain.setValueAtTime(1, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + (track === "Kick" ? 0.45 : 0.35));
        o.connect(g);
        o.start(t);
        o.stop(t + 0.5);
        return;
    }
    const src = ctx.createBufferSource();
    src.buffer = nb;
    const filter = ctx.createBiquadFilter();
    const dur = track === "Open hat" ? 0.35 : track === "Closed hat" ? 0.05 : track === "Clap" ? 0.2 : 0.18;
    filter.type = track.includes("hat") ? "highpass" : "bandpass";
    filter.frequency.value = track.includes("hat") ? 7000 : track === "Clap" ? 1500 : 1800;
    src.connect(filter).connect(g);
    g.gain.setValueAtTime(track.includes("hat") ? 0.35 : 0.7, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    if (track === "Snare") {
        const o = ctx.createOscillator(), og = ctx.createGain();
        o.frequency.value = 190;
        og.gain.setValueAtTime(0.5, t);
        og.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
        o.connect(og).connect(out);
        o.start(t);
        o.stop(t + 0.15);
    }
    src.start(t);
    src.stop(t + dur + 0.05);
}

export function DrumMachinePage() {
    const [grid, setGrid] = useState(START);
    const [bpm, setBpm] = useState(100);
    const [swing, setSwing] = useState(0);
    const [playing, setPlaying] = useState(false);
    const [step, setStep] = useState(-1);
    const ctxRef = useRef<AudioContext | null>(null);
    const state = useRef({ grid, bpm, swing });
    state.current = { grid, bpm, swing };

    useEffect(() => {
        if (!playing) return;
        ctxRef.current ??= new AudioContext();
        const ctx = ctxRef.current;
        const nb = noise(ctx);
        const master = ctx.createGain();
        master.gain.value = 0.8;
        master.connect(ctx.destination);
        let next = ctx.currentTime + 0.05, s = 0;
        const timer = setInterval(() => {
            while (next < ctx.currentTime + 0.12) {
                const { grid: g, bpm: b, swing: sw } = state.current;
                for (const tr of TRACKS) if (g[tr][s]) hit(ctx, master, tr, next, nb);
                const cur = s;
                setTimeout(() => setStep(cur), Math.max(0, (next - ctx.currentTime) * 1000));
                const sixteenth = 60 / b / 4;
                next += s % 2 ? sixteenth * (1 - sw / 100) : sixteenth * (1 + sw / 100);
                s = (s + 1) % STEPS;
            }
        }, 25);
        return () => {
            clearInterval(timer);
            master.disconnect();
            setStep(-1);
        };
    }, [playing]);

    useEffect(() => () => void ctxRef.current?.close(), []);

    return (
        <ToolFrame name="Drum Machine" description="Program beats on a 16-step sequencer with synthesized drums.">
            <div className="space-y-4">
                <div className="flex flex-wrap items-end gap-4">
                    <Button type="button" onClick={() => setPlaying((p) => !p)}>
                        {playing ? "Stop" : "Play"}
                    </Button>
                    <div className="space-y-1">
                        <Label htmlFor="dm-bpm">Tempo {bpm} BPM</Label>
                        <input id="dm-bpm" type="range" min={60} max={180} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="dm-swing">Swing {swing}%</Label>
                        <input id="dm-swing" type="range" min={0} max={40} value={swing} onChange={(e) => setSwing(Number(e.target.value))} />
                    </div>
                    <Button type="button" variant="outline" onClick={() => setGrid(Object.fromEntries(TRACKS.map((t) => [t, new Array(STEPS).fill(false)])) as Record<Track, boolean[]>)}>
                        Clear
                    </Button>
                    <Button type="button" variant="outline" onClick={() => setGrid(START)}>
                        Basic beat
                    </Button>
                </div>
                <div className="overflow-x-auto">
                    <table className="border-separate border-spacing-1">
                        <tbody>
                            {TRACKS.map((tr) => (
                                <tr key={tr}>
                                    <th scope="row" className="pr-2 text-left text-sm font-medium whitespace-nowrap">
                                        {tr}
                                    </th>
                                    {grid[tr].map((on, i) => (
                                        <td key={i}>
                                            <button
                                                type="button"
                                                aria-label={`${tr} step ${i + 1}`}
                                                aria-pressed={on}
                                                onClick={() => setGrid((g) => ({ ...g, [tr]: g[tr].map((v, k) => (k === i ? !v : v)) }))}
                                                className={`h-8 w-8 rounded ${on ? "bg-primary" : i % 4 === 0 ? "bg-muted-foreground/25" : "bg-muted"} ${step === i ? "ring-2 ring-amber-500" : ""}`}
                                            />
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </ToolFrame>
    );
}
