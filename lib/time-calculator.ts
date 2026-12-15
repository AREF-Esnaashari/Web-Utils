/**
 * DOM-free logic for the Time Calculator:
 * - sum or subtract durations ("1h 30m", "1:30:00", "- 45m")
 * - time between two clock times (crossing midnight)
 * - a clock time plus or minus a duration
 */

const UNIT_SECONDS: Record<string, number> = {
    d: 86400, day: 86400, days: 86400,
    h: 3600, hr: 3600, hrs: 3600, hour: 3600, hours: 3600,
    m: 60, min: 60, mins: 60, minute: 60, minutes: 60,
    s: 1, sec: 1, secs: 1, second: 1, seconds: 1,
};

const DAY = 86400;

/** "1:30" = 1 h 30 min, "1:30:15" = 1 h 30 min 15 s, "2h 15m", "1.5h", "1d 2h 3m 4s". */
export function parseDuration(raw: string): number {
    const text = raw.trim().toLowerCase();
    if (!text) throw new Error("Enter a duration such as 1h 30m or 1:30:00.");
    const clock = /^(\d+):([0-5]?\d)(?::([0-5]?\d(?:\.\d+)?))?$/.exec(text);
    if (clock) return Number(clock[1]) * 3600 + Number(clock[2]) * 60 + Number(clock[3] ?? 0);
    const pattern = /(\d+(?:\.\d+)?)\s*([a-z]+)/g;
    let total = 0;
    let consumed = "";
    for (const match of text.matchAll(pattern)) {
        const factor = UNIT_SECONDS[match[2]];
        if (factor === undefined) throw new Error(`"${match[2]}" is not a time unit. Use d, h, m or s.`);
        total += Number(match[1]) * factor;
        consumed += match[0];
    }
    if (!consumed || consumed.replace(/\s/g, "") !== text.replace(/[\s,]/g, "").replace(/and/g, "")) {
        throw new Error(`Could not read "${raw.trim()}". Use a form like 1h 30m, 90m or 1:30:00.`);
    }
    return total;
}

export interface DurationLine {
    sign: 1 | -1;
    seconds: number;
    text: string;
}

/** One duration per line; a line may start with + or -. Blank lines are ignored. */
export function parseDurationList(text: string): DurationLine[] {
    const lines: DurationLine[] = [];
    text.split(/\r?\n/).forEach((line, index) => {
        const trimmed = line.trim();
        if (!trimmed) return;
        const sign: 1 | -1 = trimmed.startsWith("-") ? -1 : 1;
        const body = trimmed.replace(/^[+-]\s*/, "");
        try {
            lines.push({ sign, seconds: parseDuration(body), text: trimmed });
        } catch (caught) {
            throw new Error(`Line ${index + 1}: ${caught instanceof Error ? caught.message : "invalid duration"}`);
        }
    });
    if (!lines.length) throw new Error("Enter at least one duration, one per line.");
    return lines;
}

const pad = (value: number) => String(value).padStart(2, "0");

function roundSeconds(seconds: number): number {
    return Math.round(seconds * 1000) / 1000;
}

/** 93784 -> "26:03:04" (hours are not wrapped at 24). */
export function formatClockDuration(totalSeconds: number): string {
    const sign = totalSeconds < 0 ? "-" : "";
    let rest = Math.abs(roundSeconds(totalSeconds));
    const hours = Math.floor(rest / 3600);
    rest -= hours * 3600;
    const minutes = Math.floor(rest / 60);
    const seconds = rest - minutes * 60;
    const secondsText = Number.isInteger(seconds) ? pad(seconds) : seconds.toFixed(3).padStart(6, "0");
    return `${sign}${hours}:${pad(minutes)}:${secondsText}`;
}

/** 93784 -> "1 d 2 h 3 min 4 s" */
export function formatWords(totalSeconds: number): string {
    const sign = totalSeconds < 0 ? "−" : "";
    let rest = Math.abs(roundSeconds(totalSeconds));
    const parts: string[] = [];
    for (const [label, size] of [["d", DAY], ["h", 3600], ["min", 60]] as const) {
        const count = Math.floor(rest / size);
        if (count) parts.push(`${count} ${label}`);
        rest -= count * size;
    }
    if (rest || !parts.length) parts.push(`${Number(rest.toFixed(3))} s`);
    return sign + parts.join(" ");
}

export interface DurationSummary {
    totalSeconds: number;
    clock: string;
    words: string;
    decimalHours: string;
    decimalMinutes: string;
}

export function summarize(totalSeconds: number): DurationSummary {
    return {
        totalSeconds,
        clock: formatClockDuration(totalSeconds),
        words: formatWords(totalSeconds),
        decimalHours: (totalSeconds / 3600).toFixed(4).replace(/\.?0+$/, ""),
        decimalMinutes: (totalSeconds / 60).toFixed(2).replace(/\.?0+$/, ""),
    };
}

export function sumDurations(text: string): DurationSummary {
    const total = parseDurationList(text).reduce((sum, line) => sum + line.sign * line.seconds, 0);
    return summarize(total);
}

/** "14:30", "2:30 pm", "09:05:10", "12 am" -> seconds since midnight. */
export function parseClock(raw: string): number {
    const text = raw.trim().toLowerCase().replace(/\./g, "");
    const match = /^(\d{1,2})(?::([0-5]\d))?(?::([0-5]\d))?\s*(am|pm|a|p)?$/.exec(text);
    if (!match) throw new Error(`Could not read the time "${raw.trim()}". Use 14:30 or 2:30 pm.`);
    let hours = Number(match[1]);
    const minutes = Number(match[2] ?? 0);
    const seconds = Number(match[3] ?? 0);
    const meridiem = match[4]?.[0];
    if (meridiem) {
        if (hours < 1 || hours > 12) throw new Error(`"${raw.trim()}": hours must be 1–12 with am/pm.`);
        hours = (hours % 12) + (meridiem === "p" ? 12 : 0);
    } else if (hours > 23) {
        throw new Error(`"${raw.trim()}": hours must be 0–23.`);
    } else if (match[2] === undefined) {
        throw new Error(`Could not read the time "${raw.trim()}". Use 14:30 or 2:30 pm.`);
    }
    return hours * 3600 + minutes * 60 + seconds;
}

export function formatClock(secondsOfDay: number): string {
    const value = ((Math.round(secondsOfDay) % DAY) + DAY) % DAY;
    const hours = Math.floor(value / 3600);
    const minutes = Math.floor((value % 3600) / 60);
    const seconds = value % 60;
    const h12 = hours % 12 || 12;
    const base24 = `${pad(hours)}:${pad(minutes)}${seconds ? `:${pad(seconds)}` : ""}`;
    const base12 = `${h12}:${pad(minutes)}${seconds ? `:${pad(seconds)}` : ""} ${hours < 12 ? "AM" : "PM"}`;
    return `${base24} (${base12})`;
}

export interface BetweenResult extends DurationSummary {
    overnight: boolean;
}

/** Time from start to end. If end is earlier, it is taken as the next day. */
export function timeBetween(start: string, end: string): BetweenResult {
    const from = parseClock(start);
    const to = parseClock(end);
    const overnight = to < from;
    return { ...summarize(overnight ? to + DAY - from : to - from), overnight };
}

export interface ShiftResult {
    secondsOfDay: number;
    clock: string;
    /** Whole days moved forward (positive) or back (negative). */
    dayOffset: number;
}

export function shiftClock(start: string, duration: string, direction: "add" | "subtract"): ShiftResult {
    const from = parseClock(start);
    const delta = parseDuration(duration) * (direction === "subtract" ? -1 : 1);
    const raw = from + delta;
    const dayOffset = Math.floor(raw / DAY);
    return { secondsOfDay: raw - dayOffset * DAY, clock: formatClock(raw), dayOffset };
}

/**
 * Text entry point for the catalog/MCP: fields.mode is "sum" (fields.durations),
 * "between" (fields.start, fields.end) or "add"/"subtract" (fields.start, fields.duration).
 */
export function runTimeCalculator(fields: Record<string, string | undefined>): string {
    const mode = (fields.mode || "sum").trim();
    if (mode === "sum") {
        const result = sumDurations(fields.durations ?? "");
        return `${result.clock} (${result.words}) = ${result.decimalHours} h = ${result.decimalMinutes} min`;
    }
    if (mode === "between") {
        const result = timeBetween(fields.start ?? "", fields.end ?? "");
        return `${result.clock} (${result.words})${result.overnight ? ", ending the next day" : ""}`;
    }
    if (mode === "add" || mode === "subtract") {
        const result = shiftClock(fields.start ?? "", fields.duration ?? "", mode);
        return `${result.clock}, ${describeDayOffset(result.dayOffset)}`;
    }
    throw new Error("Mode must be sum, between, add or subtract.");
}

export function describeDayOffset(offset: number): string {
    if (!offset) return "same day";
    const days = Math.abs(offset);
    return `${days} day${days === 1 ? "" : "s"} ${offset > 0 ? "later" : "earlier"}`;
}
