"use client";

import { useState } from "react";
import { Calculator, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ToolFrame } from "@/components/tool-kit/frame";
import {
    calculateTimeCard,
    formatDuration,
    formatHours,
    formatTimeCardSummary,
    parseTimeCardEntries,
    type TimeCardSummary,
} from "@/lib/time-card-calculator";

const SAMPLE = `2026-01-05 09:00 17:00 30
2026-01-06 09:00 17:30 30
2026-01-07 09:00 17:00 30
2026-01-08 09:00 17:00 30
2026-01-09 09:00 18:00 30`;

function numberOrUndefined(value: string): number | undefined {
    return value.trim() === "" ? undefined : Number(value);
}

export function TimeCardCalculatorPage() {
    const [entriesText, setEntriesText] = useState(SAMPLE);
    const [hourlyRate, setHourlyRate] = useState("25");
    const [dailyOvertimeAfter, setDailyOvertimeAfter] = useState("8");
    const [weeklyOvertimeAfter, setWeeklyOvertimeAfter] = useState("40");
    const [overtimeMultiplier, setOvertimeMultiplier] = useState("1.5");
    const [roundingMinutes, setRoundingMinutes] = useState("0");
    const [summary, setSummary] = useState<TimeCardSummary | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    const calculate = (event: React.FormEvent) => {
        event.preventDefault();
        setError(null);
        setCopied(false);
        try {
            setSummary(
                calculateTimeCard(parseTimeCardEntries(entriesText), {
                    hourlyRate: numberOrUndefined(hourlyRate),
                    dailyOvertimeAfterHours: numberOrUndefined(dailyOvertimeAfter),
                    weeklyOvertimeAfterHours: numberOrUndefined(weeklyOvertimeAfter),
                    overtimeMultiplier: numberOrUndefined(overtimeMultiplier),
                    roundingMinutes: numberOrUndefined(roundingMinutes),
                }),
            );
        } catch (caught) {
            setSummary(null);
            setError(caught instanceof Error ? caught.message : "Could not calculate this time card. Check the shifts and try again.");
        }
    };

    const copyResult = async () => {
        if (!summary) return;
        try {
            await navigator.clipboard.writeText(formatTimeCardSummary(summary));
            setCopied(true);
        } catch {
            setError("Could not copy - your browser blocked clipboard access. Select the result text and copy it manually.");
        }
    };

    return (
        <ToolFrame
            name="Time Card Calculator"
            description="Turn clock-in and clock-out shifts into hours, daily and weekly overtime, and gross pay. Entries stay in this tab and are never uploaded."
        >
            <form className="space-y-4" onSubmit={calculate}>
                <div className="space-y-2">
                    <Label htmlFor="time-card-entries">Shifts, one per line</Label>
                    <Textarea
                        id="time-card-entries"
                        value={entriesText}
                        onChange={(event) => setEntriesText(event.target.value)}
                        rows={6}
                        spellCheck={false}
                        aria-describedby="time-card-format-help"
                        placeholder={"2026-01-05 09:00 17:00 30"}
                    />
                    <p id="time-card-format-help" className="text-sm text-muted-foreground">
                        Each line is date, clock-in, clock-out and optional unpaid break minutes, for example
                        {" "}<span className="font-mono">2026-01-05 09:00 17:00 30</span>. A clock-out earlier than the
                        clock-in is an overnight shift. Lines starting with # are ignored.
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="time-card-rate">Hourly rate</Label>
                        <Input id="time-card-rate" type="number" min="0" step="0.01" inputMode="decimal" value={hourlyRate} onChange={(event) => setHourlyRate(event.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="time-card-rounding">Round each shift to nearest minutes</Label>
                        <Input id="time-card-rounding" type="number" min="0" max="60" step="1" inputMode="numeric" value={roundingMinutes} onChange={(event) => setRoundingMinutes(event.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="time-card-daily-ot">Daily overtime after hours</Label>
                        <Input id="time-card-daily-ot" type="number" min="0" step="0.5" inputMode="decimal" value={dailyOvertimeAfter} onChange={(event) => setDailyOvertimeAfter(event.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="time-card-weekly-ot">Weekly overtime after hours</Label>
                        <Input id="time-card-weekly-ot" type="number" min="0" step="0.5" inputMode="decimal" value={weeklyOvertimeAfter} onChange={(event) => setWeeklyOvertimeAfter(event.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="time-card-multiplier">Overtime multiplier</Label>
                        <Input id="time-card-multiplier" type="number" min="1" max="3" step="0.1" inputMode="decimal" value={overtimeMultiplier} onChange={(event) => setOvertimeMultiplier(event.target.value)} />
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <Button type="submit">
                        <Calculator className="size-4" />
                        Calculate time card
                    </Button>
                    {summary ? (
                        <Button type="button" variant="outline" onClick={() => void copyResult()}>
                            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                            {copied ? "Copied" : "Copy result"}
                        </Button>
                    ) : null}
                </div>

                {error ? (
                    <p role="alert" className="text-sm text-destructive">{error}</p>
                ) : null}
            </form>

            {summary ? (
                <div className="mt-6 space-y-4" aria-live="polite">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[560px] border-collapse text-sm">
                            <caption className="pb-2 text-left font-semibold">Hours by day</caption>
                            <thead>
                                <tr className="border-b text-left text-muted-foreground">
                                    <th scope="col" className="py-2 pr-3 font-medium">Date</th>
                                    <th scope="col" className="py-2 pr-3 font-medium">Net</th>
                                    <th scope="col" className="py-2 pr-3 font-medium">Regular</th>
                                    <th scope="col" className="py-2 pr-3 font-medium">Daily OT</th>
                                    <th scope="col" className="py-2 pr-3 font-medium">Break</th>
                                    <th scope="col" className="py-2 font-medium">Gross</th>
                                </tr>
                            </thead>
                            <tbody>
                                {summary.days.map((day) => (
                                    <tr key={day.date} className="border-b last:border-0">
                                        <td className="py-2 pr-3 font-mono">{day.date}</td>
                                        <td className="py-2 pr-3">{formatHours(day.netMinutes)}h ({formatDuration(day.netMinutes)})</td>
                                        <td className="py-2 pr-3">{formatHours(day.regularMinutes)}h</td>
                                        <td className="py-2 pr-3">{formatHours(day.dailyOvertimeMinutes)}h</td>
                                        <td className="py-2 pr-3">{formatHours(day.breakMinutes)}h</td>
                                        <td className="py-2">{formatHours(day.grossMinutes)}h</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <dl className="grid gap-3 text-sm sm:grid-cols-2">
                        <div className="rounded-lg border p-3">
                            <dt className="text-muted-foreground">Total net hours</dt>
                            <dd className="text-lg font-semibold">{formatHours(summary.totalNetMinutes)}h ({formatDuration(summary.totalNetMinutes)})</dd>
                        </div>
                        <div className="rounded-lg border p-3">
                            <dt className="text-muted-foreground">Regular / overtime hours</dt>
                            <dd className="text-lg font-semibold">{formatHours(summary.regularMinutes)}h / {formatHours(summary.overtimeMinutes)}h</dd>
                        </div>
                        <div className="rounded-lg border p-3">
                            <dt className="text-muted-foreground">Daily / weekly overtime</dt>
                            <dd className="text-lg font-semibold">{formatHours(summary.dailyOvertimeMinutes)}h / {formatHours(summary.weeklyOvertimeMinutes)}h</dd>
                        </div>
                        <div className="rounded-lg border p-3">
                            <dt className="text-muted-foreground">Gross pay</dt>
                            <dd className="text-lg font-semibold">${summary.pay.grossPay.toFixed(2)}</dd>
                            <dd className="text-xs text-muted-foreground">
                                Regular ${summary.pay.regularPay.toFixed(2)} + overtime ${summary.pay.overtimePay.toFixed(2)} at ${summary.pay.hourlyRate.toFixed(2)}/h
                            </dd>
                        </div>
                    </dl>
                    <p className="text-sm text-muted-foreground">
                        Break total: {formatHours(summary.totalBreakMinutes)}h. Weekly overtime is taken from regular hours
                        above the weekly threshold, so daily-level rows above are before that weekly adjustment.
                    </p>
                </div>
            ) : null}
        </ToolFrame>
    );
}
