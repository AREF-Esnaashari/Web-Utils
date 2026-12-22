"use client";

import { useEffect, useId, useState } from "react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Label } from "@/components/ui/label";
import { COMMON_ZONES, formatOffset, isDaylightSaving, isValidZone, zoneTime, type ZoneTime } from "@/lib/clock-tools";

const INPUT_CLASS =
    "block w-full rounded-md border bg-background p-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const BUTTON_CLASS =
    "rounded-md border px-3 py-1.5 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";

function useNow(): Date | null {
    const [now, setNow] = useState<Date | null>(null);
    useEffect(() => {
        const tick = () => setNow(new Date());
        tick();
        const id = window.setInterval(tick, 1000);
        return () => window.clearInterval(id);
    }, []);
    return now;
}

/**
 * Live clock: one featured zone (with its offset from your local time) and,
 * when editable, a list of extra zones the visitor can add or remove.
 */
export function LiveClockTool({
    name,
    description,
    zone,
    zoneLabel,
    compareZones = [],
    editable = false,
}: {
    name: string;
    description: string;
    zone?: string;
    zoneLabel?: string;
    compareZones?: { zone: string; label: string }[];
    editable?: boolean;
}) {
    const baseId = useId();
    const now = useNow();
    const [hour12, setHour12] = useState(true);
    const [zones, setZones] = useState(compareZones);
    const [choice, setChoice] = useState(COMMON_ZONES[0].zone);
    const [custom, setCustom] = useState("");
    const [error, setError] = useState<string | null>(null);

    const add = (z: string) => {
        const value = z.trim();
        if (!isValidZone(value)) return setError(`"${value}" is not a known time zone. Use an IANA name such as Asia/Kolkata.`);
        setError(null);
        if (!zones.some((x) => x.zone === value)) setZones([...zones, { zone: value, label: COMMON_ZONES.find((c) => c.zone === value)?.label ?? value.split("/").pop()!.replace(/_/g, " ") }]);
    };

    const local = now ? Intl.DateTimeFormat().resolvedOptions().timeZone : "";
    const featured: ZoneTime | null = now && zone ? zoneTime(now, zone, zoneLabel ?? zone, hour12) : null;
    const localOffset = now ? -now.getTimezoneOffset() : 0;

    return (
        <ToolFrame name={name} description={description}>
            <div className="space-y-5" aria-live="off">
                {!now ? (
                    <p className="text-sm text-muted-foreground">Loading the current time…</p>
                ) : (
                    <>
                        {featured ? (
                            <div className="rounded-lg border p-6 text-center">
                                <p className="text-sm text-muted-foreground">{featured.label}</p>
                                <p className="font-mono text-5xl font-bold tabular-nums sm:text-6xl">{featured.time}</p>
                                <p className="mt-2 text-sm">{featured.date}</p>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    {featured.abbreviation} · {featured.offset}
                                    {isDaylightSaving(now, featured.zone) ? " · daylight saving time" : ""}
                                    {" · "}
                                    {featured.offsetMinutes === localOffset ? "same as your time" : `${Math.abs(featured.offsetMinutes - localOffset) / 60} h ${featured.offsetMinutes > localOffset ? "ahead of" : "behind"} you (${formatOffset(localOffset)})`}
                                </p>
                            </div>
                        ) : null}
                        {zones.length ? (
                            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                {zones.map((z) => {
                                    const t = zoneTime(now, z.zone, z.label, hour12);
                                    return (
                                        <li key={z.zone} className="rounded-md border p-3">
                                            <div className="flex items-start justify-between gap-2">
                                                <p className="text-sm font-medium">{t.label}</p>
                                                {editable ? (
                                                    <button type="button" className="text-xs text-muted-foreground hover:text-foreground" aria-label={`Remove ${t.label}`} onClick={() => setZones(zones.filter((x) => x.zone !== z.zone))}>
                                                        Remove
                                                    </button>
                                                ) : null}
                                            </div>
                                            <p className="font-mono text-2xl font-semibold tabular-nums">{t.time}</p>
                                            <p className="text-xs text-muted-foreground">
                                                {t.date} · {t.abbreviation} ({t.offset})
                                            </p>
                                        </li>
                                    );
                                })}
                            </ul>
                        ) : null}
                        <div className="flex flex-wrap items-end gap-3">
                            <label className="flex items-center gap-2 text-sm">
                                <input type="checkbox" checked={hour12} onChange={(e) => setHour12(e.target.checked)} />
                                12-hour clock
                            </label>
                            <p className="text-xs text-muted-foreground">Your time zone: {local}</p>
                        </div>
                        {editable ? (
                            <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto] sm:items-end">
                                <div className="space-y-1">
                                    <Label htmlFor={`${baseId}-zone`}>Add a city</Label>
                                    <select id={`${baseId}-zone`} className={INPUT_CLASS} value={choice} onChange={(e) => setChoice(e.target.value)}>
                                        {COMMON_ZONES.map((c) => (
                                            <option key={c.zone} value={c.zone}>
                                                {c.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <button type="button" className={BUTTON_CLASS} onClick={() => add(choice)}>
                                    Add
                                </button>
                                <div className="space-y-1">
                                    <Label htmlFor={`${baseId}-custom`}>Or any IANA zone</Label>
                                    <input id={`${baseId}-custom`} className={INPUT_CLASS} placeholder="e.g. America/Toronto" value={custom} onChange={(e) => setCustom(e.target.value)} />
                                </div>
                                <button type="button" className={BUTTON_CLASS} disabled={!custom.trim()} onClick={() => add(custom)}>
                                    Add zone
                                </button>
                            </div>
                        ) : null}
                        {error ? (
                            <p role="alert" className="text-sm text-destructive">
                                {error}
                            </p>
                        ) : null}
                    </>
                )}
            </div>
        </ToolFrame>
    );
}
