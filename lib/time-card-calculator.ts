/**
 * DOM-free time-card logic.
 *
 * A time card is a list of shifts. Each shift has a date, a clock-in time,
 * a clock-out time and an optional unpaid break. Shifts on the same date
 * (split shifts) are summed before the daily overtime split is applied.
 * A clock-out earlier than the clock-in is an overnight shift ending the
 * next day; equal clock-in and clock-out times are rejected as ambiguous.
 */

export interface TimeCardEntry {
    date: string;
    clockIn: string;
    clockOut: string;
    breakMinutes?: number;
}

export interface TimeCardOptions {
    hourlyRate?: number;
    dailyOvertimeAfterHours?: number;
    weeklyOvertimeAfterHours?: number;
    overtimeMultiplier?: number;
    roundingMinutes?: number;
}

export interface TimeCardDay {
    date: string;
    shiftCount: number;
    grossMinutes: number;
    breakMinutes: number;
    netMinutes: number;
    regularMinutes: number;
    dailyOvertimeMinutes: number;
}

export interface TimeCardPay {
    hourlyRate: number;
    regularPay: number;
    overtimePay: number;
    grossPay: number;
}

export interface TimeCardSummary {
    days: TimeCardDay[];
    totalGrossMinutes: number;
    totalBreakMinutes: number;
    totalNetMinutes: number;
    regularMinutes: number;
    dailyOvertimeMinutes: number;
    weeklyOvertimeMinutes: number;
    overtimeMinutes: number;
    pay: TimeCardPay;
}

export const TIME_CARD_DEFAULTS: Required<Omit<TimeCardOptions, "hourlyRate">> & { hourlyRate: number } = {
    hourlyRate: 0,
    dailyOvertimeAfterHours: 8,
    weeklyOvertimeAfterHours: 40,
    overtimeMultiplier: 1.5,
    roundingMinutes: 0,
};

const MAX_ENTRIES = 366;
const MINUTES_PER_DAY = 24 * 60;

function round2(value: number): number {
    return Math.round((value + Number.EPSILON) * 100) / 100;
}

function parseFinite(value: unknown, label: string): number {
    const number = typeof value === "number" ? value : Number(value);
    if (!Number.isFinite(number)) throw new Error(`${label} must be a number.`);
    return number;
}

/** Parse "9:00", "09:00" or "09:00:30" into minutes after midnight. */
export function parseClockTime(value: string, label = "Clock time"): number {
    const match = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(String(value).trim());
    if (!match) throw new Error(`${label} "${value}" is not a valid time. Use HH:MM, for example 09:00.`);
    const hours = Number(match[1]);
    const minutes = Number(match[2]);
    const seconds = match[3] ? Number(match[3]) : 0;
    if (hours > 23 || minutes > 59 || seconds > 59) {
        throw new Error(`${label} "${value}" is out of range. Hours must be 0-23 and minutes 0-59.`);
    }
    return hours * 60 + minutes + seconds / 60;
}

function validateDate(value: string, label: string): string {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value).trim());
    if (!match) throw new Error(`${label} "${value}" is not a valid date. Use YYYY-MM-DD, for example 2026-01-05.`);
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const date = new Date(Date.UTC(year, month - 1, day));
    if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
        throw new Error(`${label} "${value}" is not a real calendar date.`);
    }
    return String(value).trim();
}

interface ResolvedOptions {
    hourlyRate: number;
    dailyOvertimeAfterMinutes: number;
    weeklyOvertimeAfterMinutes: number;
    overtimeMultiplier: number;
    roundingMinutes: number;
}

function resolveOptions(options: TimeCardOptions): ResolvedOptions {
    const hourlyRate = options.hourlyRate === undefined ? 0 : parseFinite(options.hourlyRate, "Hourly rate");
    if (hourlyRate < 0 || hourlyRate > 1_000_000) throw new Error("Hourly rate must be between 0 and 1000000.");

    const dailyHours =
        options.dailyOvertimeAfterHours === undefined
            ? TIME_CARD_DEFAULTS.dailyOvertimeAfterHours
            : parseFinite(options.dailyOvertimeAfterHours, "Daily overtime threshold");
    if (dailyHours <= 0 || dailyHours > 24) throw new Error("Daily overtime threshold must be greater than 0 and at most 24 hours.");

    const weeklyHours =
        options.weeklyOvertimeAfterHours === undefined
            ? TIME_CARD_DEFAULTS.weeklyOvertimeAfterHours
            : parseFinite(options.weeklyOvertimeAfterHours, "Weekly overtime threshold");
    if (weeklyHours <= 0 || weeklyHours > 168) throw new Error("Weekly overtime threshold must be greater than 0 and at most 168 hours.");

    const multiplier =
        options.overtimeMultiplier === undefined
            ? TIME_CARD_DEFAULTS.overtimeMultiplier
            : parseFinite(options.overtimeMultiplier, "Overtime multiplier");
    if (multiplier < 1 || multiplier > 3) throw new Error("Overtime multiplier must be between 1 and 3.");

    const rounding = options.roundingMinutes === undefined ? 0 : parseFinite(options.roundingMinutes, "Rounding");
    if (!Number.isInteger(rounding) || rounding < 0 || rounding > 60) {
        throw new Error("Rounding must be a whole number of minutes between 0 and 60.");
    }

    return {
        hourlyRate,
        dailyOvertimeAfterMinutes: dailyHours * 60,
        weeklyOvertimeAfterMinutes: weeklyHours * 60,
        overtimeMultiplier: multiplier,
        roundingMinutes: rounding,
    };
}

/**
 * Parse the text format used by the page and the catalog fields.
 * One shift per line: "YYYY-MM-DD HH:MM HH:MM [breakMinutes]".
 * Commas work as separators, "09:00-17:00" works as a single range token,
 * and blank lines and lines starting with # are ignored.
 */
export function parseTimeCardEntries(text: string): TimeCardEntry[] {
    const entries: TimeCardEntry[] = [];
    const lines = String(text ?? "").split(/\r?\n/);
    lines.forEach((rawLine, index) => {
        const line = rawLine.trim();
        if (!line || line.startsWith("#")) return;
        const label = `Line ${index + 1}`;
        const tokens = line.split(/[\s,]+/).filter(Boolean);
        let date: string | undefined;
        let clockIn: string | undefined;
        let clockOut: string | undefined;
        let breakToken: string | undefined;
        if (tokens.length === 2 && tokens[1].includes("-")) {
            date = tokens[0];
            [clockIn, clockOut] = tokens[1].split("-");
        } else if (tokens.length === 3 && tokens[1].includes("-")) {
            date = tokens[0];
            [clockIn, clockOut] = tokens[1].split("-");
            breakToken = tokens[2];
        } else if (tokens.length === 3) {
            [date, clockIn, clockOut] = tokens;
        } else if (tokens.length === 4) {
            [date, clockIn, clockOut, breakToken] = tokens;
        } else {
            throw new Error(
                `${label}: expected "YYYY-MM-DD HH:MM HH:MM [break minutes]", for example "2026-01-05 09:00 17:00 30".`,
            );
        }
        let breakMinutes = 0;
        if (breakToken !== undefined) {
            breakMinutes = Number(breakToken);
            if (!Number.isInteger(breakMinutes) || breakMinutes < 0) {
                throw new Error(`${label}: break minutes "${breakToken}" must be a whole number of 0 or more.`);
            }
        }
        entries.push({ date: date ?? "", clockIn: clockIn ?? "", clockOut: clockOut ?? "", breakMinutes });
    });
    if (entries.length === 0) {
        throw new Error("Add at least one shift, one per line, like 2026-01-05 09:00 17:00 30.");
    }
    return entries;
}

export function calculateTimeCard(entries: TimeCardEntry[], options: TimeCardOptions = {}): TimeCardSummary {
    if (!Array.isArray(entries) || entries.length === 0) {
        throw new Error("Add at least one shift with a date, clock-in and clock-out time.");
    }
    if (entries.length > MAX_ENTRIES) {
        throw new Error(`A time card can have at most ${MAX_ENTRIES} shifts.`);
    }
    const resolved = resolveOptions(options);

    const byDate = new Map<string, TimeCardDay>();
    entries.forEach((entry, index) => {
        const label = `Shift ${index + 1}`;
        if (!entry || typeof entry !== "object") throw new Error(`${label}: shift is missing.`);
        const date = validateDate(entry.date ?? "", `${label} date`);
        const clockIn = parseClockTime(entry.clockIn ?? "", `${label} clock-in`);
        const clockOut = parseClockTime(entry.clockOut ?? "", `${label} clock-out`);
        if (clockIn === clockOut) {
            throw new Error(`${label} (${date}): clock-in and clock-out are the same. For an overnight shift, clock out after midnight, for example 22:00 to 06:00.`);
        }
        // Overnight shift: clock-out is on the following day.
        const gross = clockOut > clockIn ? clockOut - clockIn : clockOut + MINUTES_PER_DAY - clockIn;

        const breakMinutes = entry.breakMinutes === undefined ? 0 : parseFinite(entry.breakMinutes, `${label} break minutes`);
        if (!Number.isInteger(breakMinutes) || breakMinutes < 0) {
            throw new Error(`${label} (${date}): break minutes must be a whole number of 0 or more.`);
        }

        const roundedGross = resolved.roundingMinutes > 0 ? Math.round(gross / resolved.roundingMinutes) * resolved.roundingMinutes : gross;
        if (roundedGross <= 0) throw new Error(`${label} (${date}): the shift rounds to zero minutes. Check the times or the rounding.`);
        if (breakMinutes >= roundedGross) {
            throw new Error(`${label} (${date}): break of ${breakMinutes} minutes is not less than the ${roundedGross}-minute shift.`);
        }
        const net = roundedGross - breakMinutes;

        const day = byDate.get(date) ?? {
            date,
            shiftCount: 0,
            grossMinutes: 0,
            breakMinutes: 0,
            netMinutes: 0,
            regularMinutes: 0,
            dailyOvertimeMinutes: 0,
        };
        day.shiftCount += 1;
        day.grossMinutes += roundedGross;
        day.breakMinutes += breakMinutes;
        day.netMinutes += net;
        byDate.set(date, day);
    });

    const days = [...byDate.values()].sort((a, b) => a.date.localeCompare(b.date));
    let totalGrossMinutes = 0;
    let totalBreakMinutes = 0;
    let totalNetMinutes = 0;
    let regularMinutes = 0;
    let dailyOvertimeMinutes = 0;
    for (const day of days) {
        day.regularMinutes = Math.min(day.netMinutes, resolved.dailyOvertimeAfterMinutes);
        day.dailyOvertimeMinutes = Math.max(0, day.netMinutes - resolved.dailyOvertimeAfterMinutes);
        totalGrossMinutes += day.grossMinutes;
        totalBreakMinutes += day.breakMinutes;
        totalNetMinutes += day.netMinutes;
        regularMinutes += day.regularMinutes;
        dailyOvertimeMinutes += day.dailyOvertimeMinutes;
    }

    // Hours already counted as daily overtime do not count again toward the
    // weekly threshold; only the remaining regular hours can become weekly OT.
    const weeklyOvertimeMinutes = Math.max(0, regularMinutes - resolved.weeklyOvertimeAfterMinutes);
    const finalRegularMinutes = regularMinutes - weeklyOvertimeMinutes;
    const overtimeMinutes = dailyOvertimeMinutes + weeklyOvertimeMinutes;

    const regularPay = round2((finalRegularMinutes / 60) * resolved.hourlyRate);
    const overtimePay = round2((overtimeMinutes / 60) * resolved.hourlyRate * resolved.overtimeMultiplier);

    return {
        days,
        totalGrossMinutes,
        totalBreakMinutes,
        totalNetMinutes,
        regularMinutes: finalRegularMinutes,
        dailyOvertimeMinutes,
        weeklyOvertimeMinutes,
        overtimeMinutes,
        pay: {
            hourlyRate: resolved.hourlyRate,
            regularPay,
            overtimePay,
            grossPay: round2(regularPay + overtimePay),
        },
    };
}

export function formatHours(minutes: number): string {
    return (minutes / 60).toFixed(2);
}

export function formatDuration(minutes: number): string {
    const rounded = Math.round(minutes);
    const hours = Math.floor(rounded / 60);
    const rest = rounded % 60;
    return `${hours}:${String(rest).padStart(2, "0")}`;
}

export function formatTimeCardSummary(summary: TimeCardSummary): string {
    const lines = ["Date         Net      Regular  Daily OT  Break    Gross"];
    for (const day of summary.days) {
        lines.push(
            `${day.date}  ${formatHours(day.netMinutes)}h (${formatDuration(day.netMinutes)})  ${formatHours(day.regularMinutes)}h  ${formatHours(day.dailyOvertimeMinutes)}h  ${formatHours(day.breakMinutes)}h  ${formatHours(day.grossMinutes)}h`,
        );
    }
    lines.push(
        `Totals: gross ${formatHours(summary.totalGrossMinutes)}h, break ${formatHours(summary.totalBreakMinutes)}h, net ${formatHours(summary.totalNetMinutes)}h, regular ${formatHours(summary.regularMinutes)}h, daily overtime ${formatHours(summary.dailyOvertimeMinutes)}h, weekly overtime ${formatHours(summary.weeklyOvertimeMinutes)}h, overtime ${formatHours(summary.overtimeMinutes)}h`,
    );
    lines.push(
        `Pay: regular $${summary.pay.regularPay.toFixed(2)}, overtime $${summary.pay.overtimePay.toFixed(2)}, gross $${summary.pay.grossPay.toFixed(2)} at $${summary.pay.hourlyRate.toFixed(2)}/h`,
    );
    return lines.join("\n");
}

function optionalFieldNumber(fields: Record<string, string>, ids: string[], label: string): number | undefined {
    for (const id of ids) {
        const raw = fields[id];
        if (raw !== undefined && String(raw).trim() !== "") {
            const value = Number(raw);
            if (!Number.isFinite(value)) throw new Error(`${label} "${raw}" must be a number.`);
            return value;
        }
    }
    return undefined;
}

/**
 * Adapter for the catalog form fields. Primary ids are `entries`,
 * `hourlyRate`, `dailyOvertimeAfterHours`, `weeklyOvertimeAfterHours`,
 * `overtimeMultiplier` and `roundingMinutes`; `text` and `a` are accepted
 * as the entries text and `b` as the hourly rate for older generic forms.
 */
export function calculateTimeCardFromFields(fields: Record<string, string>): string {
    const entriesText = fields.entries ?? fields.text ?? fields.a ?? "";
    const entries = parseTimeCardEntries(entriesText);
    const summary = calculateTimeCard(entries, {
        hourlyRate: optionalFieldNumber(fields, ["hourlyRate", "b"], "Hourly rate"),
        dailyOvertimeAfterHours: optionalFieldNumber(fields, ["dailyOvertimeAfterHours", "dailyOvertimeHours"], "Daily overtime threshold"),
        weeklyOvertimeAfterHours: optionalFieldNumber(fields, ["weeklyOvertimeAfterHours", "weeklyOvertimeHours"], "Weekly overtime threshold"),
        overtimeMultiplier: optionalFieldNumber(fields, ["overtimeMultiplier"], "Overtime multiplier"),
        roundingMinutes: optionalFieldNumber(fields, ["roundingMinutes"], "Rounding"),
    });
    return formatTimeCardSummary(summary);
}
