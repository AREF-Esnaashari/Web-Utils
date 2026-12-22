/**
 * DOM-free time helpers for live clocks and timers: zone formatting, offsets,
 * duration parsing/formatting and pomodoro schedules.
 */

export interface ZoneTime {
    zone: string;
    label: string;
    time: string;
    date: string;
    abbreviation: string;
    offset: string;
    offsetMinutes: number;
}

export function isValidZone(zone: string): boolean {
    try {
        new Intl.DateTimeFormat("en-US", { timeZone: zone });
        return true;
    } catch {
        return false;
    }
}

export function zoneOffsetMinutes(date: Date, zone: string): number {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: zone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(date);
    const g = (t: string) => Number(parts.find((p) => p.type === t)?.value);
    return Math.round((Date.UTC(g("year"), g("month") - 1, g("day"), g("hour"), g("minute"), g("second")) - Math.floor(date.getTime() / 1000) * 1000) / 60000);
}

export function formatOffset(minutes: number): string {
    const sign = minutes < 0 ? "−" : "+";
    const abs = Math.abs(minutes);
    return `UTC${sign}${String(Math.floor(abs / 60)).padStart(2, "0")}:${String(abs % 60).padStart(2, "0")}`;
}

export function zoneTime(date: Date, zone: string, label = zone, hour12 = false): ZoneTime {
    if (!isValidZone(zone)) throw new Error(`"${zone}" is not a known time zone.`);
    const time = date.toLocaleTimeString("en-US", { timeZone: zone, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12 });
    const day = date.toLocaleDateString("en-US", { timeZone: zone, weekday: "long", month: "long", day: "numeric", year: "numeric" });
    const abbreviation = new Intl.DateTimeFormat("en-US", { timeZone: zone, timeZoneName: "short" }).formatToParts(date).find((p) => p.type === "timeZoneName")?.value ?? "";
    const offsetMinutes = zoneOffsetMinutes(date, zone);
    return { zone, label, time, date: day, abbreviation, offset: formatOffset(offsetMinutes), offsetMinutes };
}

export function isDaylightSaving(date: Date, zone: string): boolean {
    const y = date.getUTCFullYear();
    const jan = zoneOffsetMinutes(new Date(Date.UTC(y, 0, 1)), zone);
    const jul = zoneOffsetMinutes(new Date(Date.UTC(y, 6, 1)), zone);
    return jan !== jul && zoneOffsetMinutes(date, zone) === Math.max(jan, jul);
}

/** Parses "25", "25m", "1h30m", "90s", "1:30:00" or "05:00" into seconds. */
export function parseDuration(raw: string): number {
    const s = raw.trim().toLowerCase();
    if (!s) throw new Error("Enter a duration such as 25m, 1h30m or 05:00.");
    if (/^\d+(\.\d+)?$/.test(s)) return Math.round(Number(s) * 60);
    if (/^\d+(:\d{1,2}){1,2}$/.test(s)) {
        const p = s.split(":").map(Number);
        if (p.slice(1).some((v) => v > 59)) throw new Error("Minutes and seconds must be 59 or less.");
        return p.length === 2 ? p[0] * 60 + p[1] : p[0] * 3600 + p[1] * 60 + p[2];
    }
    const m = /^(?:(\d+(?:\.\d+)?)\s*h)?\s*(?:(\d+(?:\.\d+)?)\s*m(?:in)?)?\s*(?:(\d+(?:\.\d+)?)\s*s(?:ec)?)?$/.exec(s);
    if (!m || (!m[1] && !m[2] && !m[3])) throw new Error(`"${raw.trim()}" is not a duration. Use forms like 25m, 1h30m, 90s or 05:00.`);
    return Math.round(Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0));
}

export function formatDuration(totalSeconds: number, withDays = false): string {
    const s = Math.max(0, Math.floor(totalSeconds));
    const days = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600) + (withDays ? 0 : days * 24);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    const clock = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
    return withDays && days ? `${days}d ${clock}` : clock;
}

export function countdownParts(ms: number): { days: number; hours: number; minutes: number; seconds: number; done: boolean } {
    const s = Math.max(0, Math.floor(ms / 1000));
    return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60, done: ms <= 0 };
}

export interface PomodoroPhase {
    kind: "focus" | "short" | "long";
    seconds: number;
}

export function pomodoroSchedule(focus: number, shortBreak: number, longBreak: number, rounds: number): PomodoroPhase[] {
    if ([focus, shortBreak, longBreak].some((v) => !Number.isFinite(v) || v <= 0 || v > 240)) throw new Error("Focus and break lengths must be 1 to 240 minutes.");
    if (!Number.isInteger(rounds) || rounds < 1 || rounds > 12) throw new Error("Rounds before a long break must be 1 to 12.");
    const phases: PomodoroPhase[] = [];
    for (let i = 1; i <= rounds; i++) {
        phases.push({ kind: "focus", seconds: Math.round(focus * 60) });
        phases.push({ kind: i === rounds ? "long" : "short", seconds: Math.round((i === rounds ? longBreak : shortBreak) * 60) });
    }
    return phases;
}

export const COMMON_ZONES: { zone: string; label: string }[] = [
    { zone: "America/Los_Angeles", label: "Los Angeles" },
    { zone: "America/Denver", label: "Denver" },
    { zone: "America/Chicago", label: "Chicago" },
    { zone: "America/New_York", label: "New York" },
    { zone: "America/Sao_Paulo", label: "São Paulo" },
    { zone: "UTC", label: "UTC" },
    { zone: "Europe/London", label: "London" },
    { zone: "Europe/Paris", label: "Paris" },
    { zone: "Europe/Berlin", label: "Berlin" },
    { zone: "Africa/Lagos", label: "Lagos" },
    { zone: "Africa/Johannesburg", label: "Johannesburg" },
    { zone: "Europe/Moscow", label: "Moscow" },
    { zone: "Asia/Dubai", label: "Dubai" },
    { zone: "Asia/Kolkata", label: "Mumbai / Delhi" },
    { zone: "Asia/Singapore", label: "Singapore" },
    { zone: "Asia/Shanghai", label: "Shanghai" },
    { zone: "Asia/Tokyo", label: "Tokyo" },
    { zone: "Australia/Sydney", label: "Sydney" },
    { zone: "Pacific/Auckland", label: "Auckland" },
];
