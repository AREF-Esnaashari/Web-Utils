"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Flag, Play, RotateCcw, Square, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ToolFrame } from "@/components/tool-kit/frame";
import { formatElapsed, Stopwatch } from "@/lib/stopwatch";

export function StopwatchPage() {
    const [watch] = useState(() => new Stopwatch());

    const [display, setDisplay] = useState("00:00:00.000");
    const [running, setRunning] = useState(false);
    const [laps, setLaps] = useState<number[]>([]);
    const [copied, setCopied] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!running) return;
        let frame = 0;
        const tick = () => {
            setDisplay(watch.getFormatted());
            frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [running, watch]);

    const sync = () => setDisplay(watch.getFormatted());

    const start = () => {
        setError(null);
        setCopied(false);
        watch.start();
        setRunning(true);
        sync();
    };

    const stop = () => {
        watch.stop();
        setRunning(false);
        sync();
    };

    const reset = () => {
        setError(null);
        setCopied(false);
        watch.reset();
        setRunning(false);
        setLaps([]);
        sync();
    };

    const lap = () => {
        setCopied(false);
        watch.lap();
        setLaps(watch.getLaps());
        sync();
    };

    const copyLaps = async () => {
        const lines = laps.map((total, index) => {
            const split = total - (laps[index - 1] ?? 0);
            return `Lap ${index + 1}: ${formatElapsed(split)} (total ${formatElapsed(total)})`;
        });
        const text = [...lines, `Total: ${formatElapsed(watch.getElapsed())}`].join("\n");
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
        } catch {
            setError("Could not copy — your browser blocked clipboard access. Select the lap times above and copy them manually.");
        }
    };

    const isZero = display === "00:00:00.000" && laps.length === 0 && !running;
    const status = running ? "Running" : laps.length > 0 ? "Stopped" : "Ready";

    return (
        <ToolFrame
            name="Stopwatch"
            description="Time how long something takes, right in this tab. Start, stop, reset and record lap times with millisecond precision — nothing is uploaded."
        >
            <div className="space-y-5">
                {error ? (
                    <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {error}
                    </p>
                ) : null}

                {isZero ? (
                    <div className="rounded-xl border border-dashed p-8 text-center">
                        <Timer className="mx-auto size-8 text-muted-foreground" aria-hidden />
                        <p className="mt-2 font-semibold">No time recorded yet</p>
                        <p className="text-sm text-muted-foreground">
                            Press Start to begin timing. Use Stop to pause without losing the elapsed time, Lap to
                            record a split while it runs, and Reset to clear everything.
                        </p>
                    </div>
                ) : null}

                <div className="text-center">
                    <p
                        role="timer"
                        aria-label={`Elapsed time ${display}`}
                        className="font-mono text-4xl font-bold tabular-nums tracking-tight sm:text-5xl"
                    >
                        {display}
                    </p>
                    <p aria-live="polite" className="mt-2 text-sm text-muted-foreground">
                        {status}
                    </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2">
                    <Button type="button" disabled={running} onClick={start}>
                        <Play className="size-4" aria-hidden />
                        Start
                    </Button>
                    <Button type="button" variant="outline" disabled={!running} onClick={stop}>
                        <Square className="size-4" aria-hidden />
                        Stop
                    </Button>
                    <Button type="button" variant="outline" disabled={!running} onClick={lap}>
                        <Flag className="size-4" aria-hidden />
                        Lap
                    </Button>
                    <Button type="button" variant="outline" disabled={isZero} onClick={reset}>
                        <RotateCcw className="size-4" aria-hidden />
                        Reset
                    </Button>
                </div>

                {laps.length > 0 ? (
                    <div className="space-y-3">
                        <ol className="divide-y rounded-xl border">
                            {laps.map((total, index) => {
                                const split = total - (laps[index - 1] ?? 0);
                                return (
                                    <li key={index} className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-2 text-sm">
                                        <span className="font-medium">Lap {index + 1}</span>
                                        <span className="font-mono tabular-nums">{formatElapsed(split)}</span>
                                        <span className="font-mono text-muted-foreground tabular-nums">
                                            total {formatElapsed(total)}
                                        </span>
                                    </li>
                                );
                            })}
                        </ol>
                        <div className="flex justify-center">
                            <Button type="button" size="sm" variant="outline" onClick={() => void copyLaps()}>
                                {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                                {copied ? "Copied" : "Copy lap times"}
                            </Button>
                        </div>
                    </div>
                ) : null}
            </div>
        </ToolFrame>
    );
}
