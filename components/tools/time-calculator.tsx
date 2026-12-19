"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ToolFrame } from "@/components/tool-kit/frame";
import { describeDayOffset, shiftClock, sumDurations, timeBetween } from "@/lib/time-calculator";

type Mode = "sum" | "between" | "shift";

const MODES: { id: Mode; label: string }[] = [
    { id: "sum", label: "Add up durations" },
    { id: "between", label: "Time between" },
    { id: "shift", label: "Clock ± duration" },
];

function Row({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex justify-between gap-4 border-t py-1.5 text-sm first:border-t-0">
            <span className="text-muted-foreground">{label}</span>
            <span className="font-mono tabular-nums">{value}</span>
        </div>
    );
}

export function TimeCalculatorPage() {
    const [mode, setMode] = useState<Mode>("sum");
    const [durations, setDurations] = useState("1h 45m\n+ 2:30:00\n- 20m");
    const [start, setStart] = useState("09:15");
    const [end, setEnd] = useState("17:40");
    const [duration, setDuration] = useState("8h 30m");
    const [direction, setDirection] = useState<"add" | "subtract">("add");

    const outcome = useMemo(() => {
        try {
            if (mode === "sum") {
                const result = sumDurations(durations);
                return {
                    error: null,
                    headline: result.clock,
                    rows: [
                        ["In words", result.words],
                        ["Decimal hours", result.decimalHours],
                        ["Total minutes", result.decimalMinutes],
                        ["Total seconds", String(result.totalSeconds)],
                    ],
                };
            }
            if (mode === "between") {
                const result = timeBetween(start, end);
                return {
                    error: null,
                    headline: result.clock,
                    rows: [
                        ["In words", result.words],
                        ["Decimal hours", result.decimalHours],
                        ["Total minutes", result.decimalMinutes],
                        ["Crosses midnight", result.overnight ? "Yes, end is the next day" : "No"],
                    ],
                };
            }
            const result = shiftClock(start, duration, direction);
            return {
                error: null,
                headline: result.clock,
                rows: [["Day", describeDayOffset(result.dayOffset)]],
            };
        } catch (caught) {
            return { error: caught instanceof Error ? caught.message : "Could not calculate.", headline: "", rows: [] };
        }
    }, [mode, durations, start, end, duration, direction]);

    return (
        <ToolFrame
            name="Time Calculator"
            description="Add and subtract durations, find the time between two clock times, or move a time forward or back. Everything is calculated in this tab."
        >
            <div className="space-y-5">
                <div role="tablist" aria-label="Calculation" className="inline-flex flex-wrap gap-1 rounded-lg border p-1">
                    {MODES.map((item) => (
                        <Button
                            key={item.id}
                            type="button"
                            role="tab"
                            aria-selected={mode === item.id}
                            variant={mode === item.id ? "default" : "ghost"}
                            size="sm"
                            onClick={() => setMode(item.id)}
                        >
                            {item.label}
                        </Button>
                    ))}
                </div>

                {mode === "sum" ? (
                    <div className="space-y-2">
                        <Label htmlFor="time-durations">Durations, one per line</Label>
                        <Textarea id="time-durations" rows={6} value={durations} onChange={(event) => setDurations(event.target.value)} className="font-mono" />
                        <p className="text-xs text-muted-foreground">
                            Use 1h 30m, 90m, 45s, 1.5h, 2d or 1:30:00. Start a line with - to subtract it.
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="time-start">{mode === "between" ? "Start time" : "Time"}</Label>
                            <Input id="time-start" value={start} onChange={(event) => setStart(event.target.value)} placeholder="09:15 or 9:15 am" />
                        </div>
                        {mode === "between" ? (
                            <div className="space-y-2">
                                <Label htmlFor="time-end">End time</Label>
                                <Input id="time-end" value={end} onChange={(event) => setEnd(event.target.value)} placeholder="17:40 or 5:40 pm" />
                            </div>
                        ) : (
                            <div className="space-y-2">
                                <Label htmlFor="time-duration">Duration</Label>
                                <div className="flex gap-2">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        aria-label={direction === "add" ? "Adding; switch to subtract" : "Subtracting; switch to add"}
                                        onClick={() => setDirection(direction === "add" ? "subtract" : "add")}
                                    >
                                        {direction === "add" ? "+" : "−"}
                                    </Button>
                                    <Input id="time-duration" value={duration} onChange={(event) => setDuration(event.target.value)} placeholder="8h 30m" />
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {outcome.error ? (
                    <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {outcome.error}
                    </p>
                ) : (
                    <div className="rounded-xl border bg-muted/30 p-4">
                        <p className="text-2xl font-semibold tabular-nums" aria-live="polite" data-testid="time-result">
                            {outcome.headline}
                        </p>
                        <div className="mt-3">
                            {outcome.rows.map(([label, value]) => (
                                <Row key={label} label={label} value={value} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </ToolFrame>
    );
}
