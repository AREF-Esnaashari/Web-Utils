"use client";

import { useEffect, useRef, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";

const FREQS = [250, 500, 1000, 2000, 4000, 6000, 8000, 12000, 15000];
const STEPS = [-80, -70, -60, -50, -40, -30, -20, -10];
type Ear = "left" | "right";

export function HearingTestPage() {
    const ctx = useRef<AudioContext | null>(null);
    const [ear, setEar] = useState<Ear>("left");
    const [fi, setFi] = useState(0);
    const [si, setSi] = useState(0);
    const [results, setResults] = useState<Record<Ear, (number | null)[]>>({ left: [], right: [] });
    const [started, setStarted] = useState(false);
    const done = ear === "right" && results.right.length === FREQS.length;

    const play = () => {
        ctx.current ??= new AudioContext();
        const c = ctx.current;
        const o = c.createOscillator(), g = c.createGain(), p = c.createStereoPanner();
        o.frequency.value = FREQS[fi];
        p.pan.value = ear === "left" ? -1 : 1;
        const amp = 10 ** (STEPS[si] / 20);
        const t = c.currentTime;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(amp, t + 0.05);
        g.gain.setValueAtTime(amp, t + 0.9);
        g.gain.linearRampToValueAtTime(0, t + 1);
        o.connect(g).connect(p).connect(c.destination);
        o.start(t);
        o.stop(t + 1.05);
    };

    const record = (heard: boolean) => {
        if (!heard && si < STEPS.length - 1) {
            setSi(si + 1);
            return;
        }
        const value = heard ? STEPS[si] : null;
        setResults((r) => ({ ...r, [ear]: [...r[ear], value] }));
        setSi(0);
        if (fi < FREQS.length - 1) setFi(fi + 1);
        else if (ear === "left") {
            setEar("right");
            setFi(0);
        }
    };

    useEffect(() => {
        if (started && !done) play();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [fi, si, ear, started]);
    useEffect(() => () => void ctx.current?.close(), []);

    const summary = (list: (number | null)[]) => {
        const highest = FREQS.filter((_, i) => list[i] !== null && list[i] !== undefined).pop();
        return highest ? `${highest >= 1000 ? `${highest / 1000} kHz` : `${highest} Hz`}` : "none";
    };

    return (
        <ToolFrame name="Hearing Test" description="Check which frequencies you can hear in each ear, using headphones. This is a screening, not a medical test.">
            <div className="space-y-4">
                {!started ? (
                    <div className="space-y-3">
                        <p className="text-sm">Use headphones in a quiet room. Set your device volume to a comfortable level with music first, then do not change it. Tones start very quiet and get louder until you hear them.</p>
                        <Button type="button" onClick={() => setStarted(true)}>
                            Start test
                        </Button>
                    </div>
                ) : !done ? (
                    <div className="space-y-3 rounded-md border p-4" aria-live="polite">
                        <p className="text-lg font-medium">
                            {ear === "left" ? "Left" : "Right"} ear · {FREQS[fi] >= 1000 ? `${FREQS[fi] / 1000} kHz` : `${FREQS[fi]} Hz`} · step {si + 1} of {STEPS.length}
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <Button type="button" onClick={() => record(true)}>
                                I heard it
                            </Button>
                            <Button type="button" variant="outline" onClick={() => record(false)}>
                                I did not hear it
                            </Button>
                            <Button type="button" variant="ghost" onClick={play}>
                                Play again
                            </Button>
                        </div>
                    </div>
                ) : null}
                {(results.left.length || results.right.length) ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b text-left">
                                    <th className="py-1 pr-3">Frequency</th>
                                    <th className="py-1 pr-3">Left</th>
                                    <th className="py-1">Right</th>
                                </tr>
                            </thead>
                            <tbody>
                                {FREQS.map((f, i) => (
                                    <tr key={f} className="border-b">
                                        <td className="py-1 pr-3">{f >= 1000 ? `${f / 1000} kHz` : `${f} Hz`}</td>
                                        {(["left", "right"] as Ear[]).map((e) => (
                                            <td key={e} className="py-1 pr-3">
                                                {results[e][i] === undefined ? "—" : results[e][i] === null ? "not heard" : `heard at ${results[e][i]} dB`}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : null}
                {done ? (
                    <div className="space-y-2 rounded-md border p-4" role="status">
                        <p>
                            Highest tone heard: left {summary(results.left)}, right {summary(results.right)}. Most adults stop hearing somewhere between 12 and 17 kHz, falling with age.
                        </p>
                        <p className="text-xs text-muted-foreground">Levels are relative to your device volume, not calibrated hearing levels. See an audiologist if one ear differs a lot from the other or you have trouble hearing speech.</p>
                        <Button type="button" variant="outline" onClick={() => (setResults({ left: [], right: [] }), setEar("left"), setFi(0), setSi(0), setStarted(false))}>
                            Start over
                        </Button>
                    </div>
                ) : null}
            </div>
        </ToolFrame>
    );
}
