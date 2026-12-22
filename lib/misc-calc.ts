/**
 * DOM-free everyday calculators for CalculatorTool and LiveTextTool: calendar
 * helpers, health estimates, shapes, shoe sizes, resistor codes, time zones,
 * a safe arithmetic expression evaluator, transliteration and currency text.
 */
import type { CalcResult, CalcRow } from "@/lib/finance-calc";
import { integerToWords, isoWeek } from "@/lib/everyday-calc";
import type { StatRow } from "@/lib/text-stats";

type Fields = Record<string, string>;

function run(fn: () => CalcRow[] | { rows: CalcRow[]; note?: string }): CalcResult {
    try {
        const out = fn();
        return Array.isArray(out) ? { ok: true, rows: out } : { ok: true, ...out };
    } catch (error) {
        if (error instanceof Error && !(error instanceof TypeError)) return { ok: false, error: error.message };
        throw error;
    }
}

function num(fields: Fields, key: string, label: string, opts: { min?: number; max?: number; positive?: boolean; optional?: boolean } = {}): number {
    const raw = (fields[key] ?? "").replace(/[\s,]/g, "");
    if (raw === "") {
        if (opts.optional) return Number.NaN;
        throw new Error(`Enter a value for ${label}.`);
    }
    const value = Number(raw);
    if (!Number.isFinite(value)) throw new Error(`${label} must be a number.`);
    if (opts.positive && value <= 0) throw new Error(`${label} must be greater than 0.`);
    if (opts.min !== undefined && value < opts.min) throw new Error(`${label} must be at least ${opts.min}.`);
    if (opts.max !== undefined && value > opts.max) throw new Error(`${label} must be at most ${opts.max}.`);
    return value;
}

const fx = (v: number, d = 2) => Number(v.toFixed(d)).toLocaleString("en-US", { maximumFractionDigits: d });
const DAY = 86400000;

function parseDate(raw: string | undefined, label: string, optional = false): Date | null {
    const text = (raw ?? "").trim();
    if (!text) {
        if (optional) return null;
        throw new Error(`Enter ${label} as YYYY-MM-DD.`);
    }
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(text);
    if (!m) throw new Error(`${label} must look like 2025-03-14.`);
    const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
    if (d.getUTCMonth() !== Number(m[2]) - 1 || d.getUTCDate() !== Number(m[3])) throw new Error(`${label} is not a real calendar date.`);
    return d;
}

const todayUtc = () => {
    const n = new Date();
    return new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()));
};
const longDate = (d: Date) => d.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

// ---------------------------------------------------------------- Calendar

export function weeksInYear(fields: Fields): CalcResult {
    return run(() => {
        const y = (fields.year ?? "").trim() ? num(fields, "year", "Year", { min: 1, max: 9999 }) : new Date().getFullYear();
        if (!Number.isInteger(y)) throw new Error("Year must be a whole number.");
        const iso = isoWeek(new Date(Date.UTC(y, 11, 28))).week;
        const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
        const days = leap ? 366 : 365;
        const jan1 = new Date(Date.UTC(y, 0, 1)).toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" });
        let weekdays = 0;
        for (let t = Date.UTC(y, 0, 1); t < Date.UTC(y + 1, 0, 1); t += DAY) if (![0, 6].includes(new Date(t).getUTCDay())) weekdays++;
        return [
            { label: "ISO 8601 weeks", value: String(iso), primary: true },
            { label: "Days", value: `${days}${leap ? " (leap year)" : ""}` },
            { label: "Exact weeks", value: fx(days / 7, 4) },
            { label: "Weekdays (Mon–Fri)", value: String(weekdays) },
            { label: "1 January falls on", value: jan1 },
        ];
    });
}

export function todaysDate(fields: Fields): CalcResult {
    return run(() => {
        const tz = (fields.timezone ?? "").trim() || undefined;
        const now = new Date();
        let parts: Intl.DateTimeFormatPart[];
        try {
            parts = new Intl.DateTimeFormat("en-US", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
        } catch {
            throw new Error(`"${tz}" is not a known time zone. Use an IANA name such as Europe/London or America/New_York.`);
        }
        const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
        const d = new Date(Date.UTC(get("year"), get("month") - 1, get("day")));
        const doy = Math.round((d.getTime() - Date.UTC(d.getUTCFullYear(), 0, 1)) / DAY) + 1;
        const y = d.getUTCFullYear();
        const total = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 366 : 365;
        const w = isoWeek(d);
        return {
            rows: [
                { label: "Today", value: longDate(d), primary: true },
                { label: "ISO date", value: d.toISOString().slice(0, 10), primary: true },
                { label: "US format", value: `${String(d.getUTCMonth() + 1).padStart(2, "0")}/${String(d.getUTCDate()).padStart(2, "0")}/${y}` },
                { label: "European format", value: `${String(d.getUTCDate()).padStart(2, "0")}/${String(d.getUTCMonth() + 1).padStart(2, "0")}/${y}` },
                { label: "Day of the year", value: `${doy} of ${total} (${total - doy} days left)` },
                { label: "ISO week", value: `${w.year}-W${String(w.week).padStart(2, "0")}` },
                { label: "Quarter", value: `Q${Math.floor(d.getUTCMonth() / 3) + 1}` },
                { label: "Unix time now", value: String(Math.floor(now.getTime() / 1000)) },
            ],
            note: `Shown for ${tz ?? Intl.DateTimeFormat().resolvedOptions().timeZone}. Edit any field to refresh.`,
        };
    });
}

export function workingDays(fields: Fields): CalcResult {
    return run(() => {
        const start = parseDate(fields.start, "Start date")!;
        const end = parseDate(fields.end, "End date")!;
        const [a, b] = start <= end ? [start, end] : [end, start];
        if ((b.getTime() - a.getTime()) / DAY > 36600) throw new Error("Choose a range of 100 years or less.");
        const holidays = new Set(
            (fields.holidays ?? "")
                .split(/[\s,;]+/)
                .filter(Boolean)
                .map((h) => parseDate(h, `Holiday "${h}"`)!.toISOString().slice(0, 10)),
        );
        const weekend = fields.weekend === "fri-sat" ? [5, 6] : fields.weekend === "sun" ? [0] : [0, 6];
        let work = 0;
        let weekendDays = 0;
        let holidayHits = 0;
        for (let t = a.getTime(); t <= b.getTime(); t += DAY) {
            const d = new Date(t);
            if (weekend.includes(d.getUTCDay())) weekendDays++;
            else if (holidays.has(d.toISOString().slice(0, 10))) holidayHits++;
            else work++;
        }
        const total = Math.round((b.getTime() - a.getTime()) / DAY) + 1;
        return [
            { label: "Working days", value: work.toLocaleString("en-US"), primary: true },
            { label: "Calendar days (inclusive)", value: total.toLocaleString("en-US") },
            { label: "Weekend days", value: weekendDays.toLocaleString("en-US") },
            { label: "Holidays on working days", value: String(holidayHits) },
            { label: "Working hours (8 h/day)", value: (work * 8).toLocaleString("en-US") },
        ];
    });
}

export function dueDate(fields: Fields): CalcResult {
    return run(() => {
        const lmp = parseDate(fields.lmp, "First day of last period")!;
        const cycle = num(fields, "cycle", "Cycle length (days)", { min: 20, max: 45 });
        const due = new Date(lmp.getTime() + (280 + (cycle - 28)) * DAY);
        const conception = new Date(lmp.getTime() + (cycle - 14) * DAY);
        const now = todayUtc();
        const days = Math.round((now.getTime() - lmp.getTime()) / DAY);
        const progress = days >= 0 && days <= 300 ? `${Math.floor(days / 7)} weeks ${days % 7} days` : "outside a typical pregnancy range";
        const trimester = days < 0 ? "n/a" : days < 98 ? "First" : days < 196 ? "Second" : days <= 300 ? "Third" : "n/a";
        return {
            rows: [
                { label: "Estimated due date", value: longDate(due), primary: true },
                { label: "Estimated conception", value: longDate(conception) },
                { label: "Pregnancy today", value: progress },
                { label: "Trimester", value: trimester },
                { label: "Second trimester starts", value: longDate(new Date(lmp.getTime() + 98 * DAY)) },
                { label: "Third trimester starts", value: longDate(new Date(lmp.getTime() + 196 * DAY)) },
            ],
            note: "Uses Naegele's rule adjusted for cycle length. Only a clinician or an ultrasound can confirm dates.",
        };
    });
}

export function relativeTime(fields: Fields): CalcResult {
    return run(() => {
        const raw = (fields.date ?? "").trim();
        if (!raw) throw new Error("Enter a date or date-time, e.g. 2025-12-25 or 2025-12-25T18:00.");
        const target = Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(raw) ? `${raw}T00:00:00` : raw);
        if (Number.isNaN(target)) throw new Error("That date could not be read. Use a format like 2025-12-25 or 2025-12-25T18:00.");
        const base = (fields.from ?? "").trim() ? Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(fields.from.trim()) ? `${fields.from.trim()}T00:00:00` : fields.from.trim()) : Date.now();
        if (Number.isNaN(base)) throw new Error("The 'from' date could not be read.");
        const diff = (target - base) / 1000;
        const units: [Intl.RelativeTimeFormatUnit, number][] = [["year", 31536000], ["month", 2592000], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60], ["second", 1]];
        const [unit, size] = units.find(([, s]) => Math.abs(diff) >= s) ?? ["second", 1];
        const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
        const abs = Math.abs(diff);
        const breakdown = [Math.floor(abs / 86400) && `${Math.floor(abs / 86400)} d`, Math.floor((abs % 86400) / 3600) && `${Math.floor((abs % 86400) / 3600)} h`, Math.floor((abs % 3600) / 60) && `${Math.floor((abs % 3600) / 60)} min`].filter(Boolean).join(" ") || `${Math.round(abs)} s`;
        return [
            { label: "Relative", value: rtf.format(Math.round(diff / size), unit), primary: true },
            { label: diff >= 0 ? "Time until" : "Time since", value: breakdown },
            { label: "Total days", value: fx(abs / 86400, 2) },
            { label: "Total hours", value: fx(abs / 3600, 1) },
            { label: "Target", value: new Date(target).toLocaleString("en-US") },
        ];
    });
}

const DATE_FORMATS: [string, (d: Date) => string][] = [
    ["ISO 8601", (d) => d.toISOString()],
    ["ISO date", (d) => d.toISOString().slice(0, 10)],
    ["RFC 2822 / HTTP", (d) => d.toUTCString()],
    ["US (MM/DD/YYYY)", (d) => `${String(d.getUTCMonth() + 1).padStart(2, "0")}/${String(d.getUTCDate()).padStart(2, "0")}/${d.getUTCFullYear()}`],
    ["European (DD/MM/YYYY)", (d) => `${String(d.getUTCDate()).padStart(2, "0")}/${String(d.getUTCMonth() + 1).padStart(2, "0")}/${d.getUTCFullYear()}`],
    ["German (DD.MM.YYYY)", (d) => `${String(d.getUTCDate()).padStart(2, "0")}.${String(d.getUTCMonth() + 1).padStart(2, "0")}.${d.getUTCFullYear()}`],
    ["Long", (d) => d.toLocaleDateString("en-US", { dateStyle: "full", timeZone: "UTC" })],
    ["Compact (YYYYMMDD)", (d) => d.toISOString().slice(0, 10).replace(/-/g, "")],
    ["Unix seconds", (d) => String(Math.floor(d.getTime() / 1000))],
    ["Unix milliseconds", (d) => String(d.getTime())],
    ["Excel serial", (d) => fx(d.getTime() / DAY + 25569, 6)],
];

export function parseFlexibleDate(raw: string, order: string): Date {
    const s = raw.trim();
    if (!s) throw new Error("Enter a date.");
    if (/^\d{10}$/.test(s)) return new Date(Number(s) * 1000);
    if (/^\d{13}$/.test(s)) return new Date(Number(s));
    if (/^\d{8}$/.test(s)) return new Date(Date.UTC(Number(s.slice(0, 4)), Number(s.slice(4, 6)) - 1, Number(s.slice(6, 8))));
    const m = /^(\d{1,4})[/.-](\d{1,2})[/.-](\d{1,4})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?$/.exec(s);
    if (m) {
        let [y, mo, d] = [0, 0, 0];
        if (m[1].length === 4) [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
        else if (order === "dmy") [d, mo, y] = [Number(m[1]), Number(m[2]), Number(m[3])];
        else [mo, d, y] = [Number(m[1]), Number(m[2]), Number(m[3])];
        if (y < 100) y += y < 70 ? 2000 : 1900;
        const date = new Date(Date.UTC(y, mo - 1, d, Number(m[4] ?? 0), Number(m[5] ?? 0), Number(m[6] ?? 0)));
        if (date.getUTCMonth() !== mo - 1 || date.getUTCDate() !== d) throw new Error("That is not a real calendar date. Check the day/month order setting.");
        return date;
    }
    const parsed = Date.parse(s);
    if (Number.isNaN(parsed)) throw new Error(`"${s}" is not a date format I recognise.`);
    return new Date(parsed);
}

export function dateFormats(fields: Fields): CalcResult {
    return run(() => {
        const d = parseFlexibleDate(fields.date ?? "", fields.order || "mdy");
        return { rows: DATE_FORMATS.map(([label, f], i) => ({ label, value: f(d), primary: i < 2 })), note: "Times are shown in UTC." };
    });
}

// ---------------------------------------------------------------- Time zones

function zoneOffsetMinutes(utcMs: number, zone: string): number {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: zone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(new Date(utcMs));
    const g = (t: string) => Number(parts.find((p) => p.type === t)?.value);
    return (Date.UTC(g("year"), g("month") - 1, g("day"), g("hour"), g("minute"), g("second")) - utcMs) / 60000;
}

export function zonedToUtc(y: number, mo: number, d: number, h: number, mi: number, zone: string): number {
    const guess = Date.UTC(y, mo - 1, d, h, mi);
    let utc = guess - zoneOffsetMinutes(guess, zone) * 60000;
    utc = guess - zoneOffsetMinutes(utc, zone) * 60000;
    return utc;
}

function checkZone(zone: string): string {
    try {
        new Intl.DateTimeFormat("en-US", { timeZone: zone });
        return zone;
    } catch {
        throw new Error(`"${zone}" is not a known time zone. Use an IANA name such as Asia/Kolkata.`);
    }
}

export function convertTimeZone(fields: Fields, defaults: { from?: string; to?: string } = {}): CalcResult {
    return run(() => {
        const from = checkZone((fields.from ?? "").trim() || defaults.from || "UTC");
        const to = checkZone((fields.to ?? "").trim() || defaults.to || "UTC");
        const dateRaw = (fields.date ?? "").trim();
        const timeRaw = (fields.time ?? "").trim() || "09:00";
        const tm = /^(\d{1,2}):(\d{2})\s*(am|pm)?$/i.exec(timeRaw);
        if (!tm) throw new Error("Time must look like 09:30 or 9:30 pm.");
        let h = Number(tm[1]);
        if (tm[3]) h = (h % 12) + (tm[3].toLowerCase() === "pm" ? 12 : 0);
        if (h > 23 || Number(tm[2]) > 59) throw new Error("That is not a valid time.");
        let y: number, mo: number, d: number;
        if (dateRaw) {
            const dt = parseDate(dateRaw, "Date")!;
            [y, mo, d] = [dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate()];
        } else {
            const now = new Date();
            const p = new Intl.DateTimeFormat("en-CA", { timeZone: from, year: "numeric", month: "2-digit", day: "2-digit" }).format(now).split("-").map(Number);
            [y, mo, d] = p;
        }
        const utc = zonedToUtc(y, mo, d, h, Number(tm[2]), from);
        const show = (zone: string) => new Date(utc).toLocaleString("en-US", { timeZone: zone, weekday: "short", month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit", timeZoneName: "short" });
        const diff = (zoneOffsetMinutes(utc, to) - zoneOffsetMinutes(utc, from)) / 60;
        return [
            { label: `In ${to}`, value: show(to), primary: true },
            { label: `In ${from}`, value: show(from) },
            { label: "UTC", value: new Date(utc).toISOString().replace(".000Z", "Z") },
            { label: "Difference", value: `${to} is ${diff === 0 ? "the same as" : `${Math.abs(diff)} hour${Math.abs(diff) === 1 ? "" : "s"} ${diff > 0 ? "ahead of" : "behind"}`} ${from}` },
        ];
    });
}

// ---------------------------------------------------------------- Health

export function calories(fields: Fields): CalcResult {
    return run(() => {
        const sex = fields.sex === "female" ? "female" : "male";
        const age = num(fields, "age", "Age", { min: 15, max: 100 });
        const height = num(fields, "height", "Height (cm)", { min: 100, max: 250 });
        const weight = num(fields, "weight", "Weight (kg)", { min: 30, max: 300 });
        const activity = Number(fields.activity || 1.55);
        if (![1.2, 1.375, 1.55, 1.725, 1.9].includes(activity)) throw new Error("Choose an activity level.");
        const bmr = 10 * weight + 6.25 * height - 5 * age + (sex === "male" ? 5 : -161);
        const tdee = bmr * activity;
        return {
            rows: [
                { label: "Maintenance calories (TDEE)", value: `${Math.round(tdee).toLocaleString("en-US")} kcal/day`, primary: true },
                { label: "Basal metabolic rate", value: `${Math.round(bmr).toLocaleString("en-US")} kcal/day` },
                { label: "Mild weight loss (≈0.25 kg/week)", value: `${Math.round(tdee - 250).toLocaleString("en-US")} kcal/day` },
                { label: "Weight loss (≈0.5 kg/week)", value: `${Math.round(tdee - 500).toLocaleString("en-US")} kcal/day` },
                { label: "Weight gain (≈0.5 kg/week)", value: `${Math.round(tdee + 500).toLocaleString("en-US")} kcal/day` },
            ],
            note: "Mifflin-St Jeor equation. An estimate, not medical advice.",
        };
    });
}

export function bodyFat(fields: Fields): CalcResult {
    return run(() => {
        const sex = fields.sex === "female" ? "female" : "male";
        const height = num(fields, "height", "Height (cm)", { min: 100, max: 250 });
        const neck = num(fields, "neck", "Neck (cm)", { positive: true });
        const waist = num(fields, "waist", "Waist (cm)", { positive: true });
        const hip = sex === "female" ? num(fields, "hip", "Hip (cm)", { positive: true }) : 0;
        const weight = num(fields, "weight", "Weight (kg)", { positive: true, optional: true });
        const diff = sex === "male" ? waist - neck : waist + hip - neck;
        if (diff <= 0) throw new Error(sex === "male" ? "Waist must be larger than neck." : "Waist plus hip must be larger than neck.");
        const pct = sex === "male" ? 495 / (1.0324 - 0.19077 * Math.log10(diff) + 0.15456 * Math.log10(height)) - 450 : 495 / (1.29579 - 0.35004 * Math.log10(diff) + 0.221 * Math.log10(height)) - 450;
        const bands = sex === "male" ? [[6, "Essential fat"], [14, "Athletes"], [18, "Fitness"], [25, "Average"], [Infinity, "Above average"]] : [[14, "Essential fat"], [21, "Athletes"], [25, "Fitness"], [32, "Average"], [Infinity, "Above average"]];
        const category = (bands.find(([limit]) => pct < (limit as number)) ?? bands[bands.length - 1])[1] as string;
        const rows: CalcRow[] = [
            { label: "Body fat", value: `${fx(pct, 1)}%`, primary: true },
            { label: "Category", value: category },
        ];
        if (Number.isFinite(weight)) rows.push({ label: "Fat mass", value: `${fx((weight * pct) / 100, 1)} kg` }, { label: "Lean mass", value: `${fx(weight * (1 - pct / 100), 1)} kg` });
        return { rows, note: "U.S. Navy circumference method. Measure at the narrowest neck point and at the navel (men) or narrowest waist (women)." };
    });
}

// ---------------------------------------------------------------- Shapes

export function shapeAreaVolume(fields: Fields): CalcResult {
    return run(() => {
        const shape = fields.shape || "rectangle";
        const a = num(fields, "a", "Dimension A", { positive: true });
        const b = num(fields, "b", "Dimension B", { positive: true, optional: true });
        const c = num(fields, "c", "Dimension C", { positive: true, optional: true });
        const need = (v: number, label: string) => {
            if (!Number.isFinite(v)) throw new Error(`Enter ${label}.`);
            return v;
        };
        const PI = Math.PI;
        switch (shape) {
            case "square": return [{ label: "Area", value: fx(a * a, 4), primary: true }, { label: "Perimeter", value: fx(4 * a, 4) }, { label: "Diagonal", value: fx(a * Math.SQRT2, 4) }];
            case "rectangle": { const w = need(b, "the width as B"); return [{ label: "Area", value: fx(a * w, 4), primary: true }, { label: "Perimeter", value: fx(2 * (a + w), 4) }, { label: "Diagonal", value: fx(Math.hypot(a, w), 4) }]; }
            case "circle": return [{ label: "Area", value: fx(PI * a * a, 4), primary: true }, { label: "Circumference", value: fx(2 * PI * a, 4) }, { label: "Diameter", value: fx(2 * a, 4) }];
            case "triangle": { const h = need(b, "the height as B"); return [{ label: "Area", value: fx((a * h) / 2, 4), primary: true }]; }
            case "trapezoid": { const b2 = need(b, "the second base as B"); const h = need(c, "the height as C"); return [{ label: "Area", value: fx(((a + b2) / 2) * h, 4), primary: true }]; }
            case "ellipse": { const r2 = need(b, "the second radius as B"); return [{ label: "Area", value: fx(PI * a * r2, 4), primary: true }, { label: "Perimeter (Ramanujan)", value: fx(PI * (3 * (a + r2) - Math.sqrt((3 * a + r2) * (a + 3 * r2))), 4) }]; }
            case "cube": return [{ label: "Volume", value: fx(a ** 3, 4), primary: true }, { label: "Surface area", value: fx(6 * a * a, 4) }];
            case "box": { const w = need(b, "the width as B"); const h = need(c, "the height as C"); return [{ label: "Volume", value: fx(a * w * h, 4), primary: true }, { label: "Surface area", value: fx(2 * (a * w + a * h + w * h), 4) }, { label: "Space diagonal", value: fx(Math.hypot(a, w, h), 4) }]; }
            case "sphere": return [{ label: "Volume", value: fx((4 / 3) * PI * a ** 3, 4), primary: true }, { label: "Surface area", value: fx(4 * PI * a * a, 4) }];
            case "cylinder": { const h = need(b, "the height as B"); return [{ label: "Volume", value: fx(PI * a * a * h, 4), primary: true }, { label: "Surface area", value: fx(2 * PI * a * (a + h), 4) }, { label: "Lateral area", value: fx(2 * PI * a * h, 4) }]; }
            case "cone": { const h = need(b, "the height as B"); const s = Math.hypot(a, h); return [{ label: "Volume", value: fx((PI * a * a * h) / 3, 4), primary: true }, { label: "Surface area", value: fx(PI * a * (a + s), 4) }, { label: "Slant height", value: fx(s, 4) }]; }
            case "pyramid": { const h = need(b, "the height as B"); const slant = Math.hypot(a / 2, h); return [{ label: "Volume", value: fx((a * a * h) / 3, 4), primary: true }, { label: "Surface area", value: fx(a * a + 2 * a * slant, 4) }]; }
            default: throw new Error("Choose a shape.");
        }
    });
}

// ---------------------------------------------------------------- Shoe sizes

export function shoeSize(fields: Fields): CalcResult {
    return run(() => {
        const size = num(fields, "size", "Shoe size", { positive: true });
        const system = fields.system || "us-men";
        const toCm: Record<string, (s: number) => number> = {
            "us-men": (s) => ((s + 22) / 3) * 2.54,
            "us-women": (s) => ((s + 21) / 3) * 2.54,
            uk: (s) => ((s + 23) / 3) * 2.54,
            eu: (s) => (s * 2) / 3 - 1.5,
            cm: (s) => s,
        };
        const cm = toCm[system]?.(size);
        if (cm === undefined) throw new Error("Choose a sizing system.");
        if (cm < 15 || cm > 35) throw new Error("That size is outside the adult range these charts cover.");
        const half = (v: number) => Math.round(v * 2) / 2;
        return {
            rows: [
                { label: "Foot length", value: `${fx(cm, 1)} cm · ${fx(cm / 2.54, 2)} in`, primary: true },
                { label: "US men's", value: String(half((cm / 2.54) * 3 - 22)) },
                { label: "US women's", value: String(half((cm / 2.54) * 3 - 21)) },
                { label: "UK", value: String(half((cm / 2.54) * 3 - 23)) },
                { label: "EU", value: String(half((cm + 1.5) * 1.5)) },
                { label: "Mondopoint (mm)", value: String(Math.round(cm * 10)) },
            ],
            note: "Based on the standard Brannock and Paris-point formulas. Brands vary by up to half a size.",
        };
    });
}

// ---------------------------------------------------------------- Resistor colour code

const BANDS = ["black", "brown", "red", "orange", "yellow", "green", "blue", "violet", "grey", "white"];
const MULTIPLIER: Record<string, number> = { ...Object.fromEntries(BANDS.map((c, i) => [c, 10 ** i])), gold: 0.1, silver: 0.01 };
const TOLERANCE: Record<string, string> = { brown: "±1%", red: "±2%", green: "±0.5%", blue: "±0.25%", violet: "±0.1%", grey: "±0.05%", gold: "±5%", silver: "±10%", none: "±20%" };
export const RESISTOR_COLORS = BANDS;

const ohms = (v: number) => (v >= 1e9 ? `${fx(v / 1e9, 3)} GΩ` : v >= 1e6 ? `${fx(v / 1e6, 3)} MΩ` : v >= 1e3 ? `${fx(v / 1e3, 3)} kΩ` : `${fx(v, 3)} Ω`);

export function resistorCode(fields: Fields): CalcResult {
    return run(() => {
        const bands = fields.bands === "5" ? 5 : 4;
        const digits = [fields.band1, fields.band2, ...(bands === 5 ? [fields.band3] : [])].map((c, i) => {
            const d = BANDS.indexOf(c ?? "");
            if (d < 0) throw new Error(`Choose a colour for digit band ${i + 1}.`);
            return d;
        });
        const mult = MULTIPLIER[fields.multiplier ?? ""];
        if (mult === undefined) throw new Error("Choose a multiplier colour.");
        const tol = TOLERANCE[fields.tolerance || "gold"] ?? "±5%";
        const value = Number(digits.join("")) * mult;
        const pct = Number(tol.replace(/[±%]/g, "")) / 100;
        return [
            { label: "Resistance", value: `${ohms(value)} ${tol}`, primary: true },
            { label: "Range", value: `${ohms(value * (1 - pct))} – ${ohms(value * (1 + pct))}` },
            { label: "Exact value", value: `${fx(value, 3)} Ω` },
        ];
    });
}

// ---------------------------------------------------------------- Expression evaluator

type Tok = { t: "num"; v: number } | { t: "op"; v: string } | { t: "id"; v: string } | { t: "(" } | { t: ")" } | { t: "," };

function tokenize(src: string): Tok[] {
    const out: Tok[] = [];
    const s = src.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/π/g, "pi").replace(/√/g, "sqrt");
    for (let i = 0; i < s.length; ) {
        const ch = s[i];
        if (/\s/.test(ch)) i++;
        else if (/[\d.]/.test(ch)) {
            const m = /^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i.exec(s.slice(i));
            if (!m) throw new Error(`Unexpected "${ch}".`);
            out.push({ t: "num", v: Number(m[0]) });
            i += m[0].length;
        } else if (/[a-z]/i.test(ch)) {
            const m = /^[a-z][a-z0-9]*/i.exec(s.slice(i))![0];
            out.push({ t: "id", v: m.toLowerCase() });
            i += m.length;
        } else if ("+-*/^%!".includes(ch)) {
            if (ch === "*" && s[i + 1] === "*") {
                out.push({ t: "op", v: "^" });
                i += 2;
            } else {
                out.push({ t: "op", v: ch });
                i++;
            }
        } else if (ch === "(" || ch === ")" || ch === ",") {
            out.push({ t: ch } as Tok);
            i++;
        } else throw new Error(`"${ch}" is not allowed. Use numbers, + − × ÷ ^ %, parentheses and functions like sqrt().`);
    }
    return out;
}

const FUNCS: Record<string, (...a: number[]) => number> = {
    sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, ln: Math.log, log: Math.log10, log2: Math.log2, exp: Math.exp, floor: Math.floor, ceil: Math.ceil, round: Math.round,
    sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh,
    min: Math.min, max: Math.max, pow: Math.pow, hypot: Math.hypot, mod: (a, b) => ((a % b) + b) % b,
};
const TRIG = new Set(["sin", "cos", "tan"]);
const INV_TRIG = new Set(["asin", "acos", "atan"]);
const CONSTS: Record<string, number> = { pi: Math.PI, e: Math.E, tau: 2 * Math.PI, phi: (1 + Math.sqrt(5)) / 2 };

function factorial(n: number): number {
    if (!Number.isInteger(n) || n < 0) throw new Error("Factorial needs a whole number of 0 or more.");
    if (n > 170) return Infinity;
    let r = 1;
    for (let i = 2; i <= n; i++) r *= i;
    return r;
}

export function evaluateExpression(src: string, opts: { degrees?: boolean; scientific?: boolean; ans?: number } = {}): number {
    const toks = tokenize(src);
    let i = 0;
    const peek = () => toks[i];
    const expectClose = () => {
        if (peek()?.t !== ")") throw new Error("A closing parenthesis is missing.");
        i++;
    };
    const primary = (): number => {
        const tok = toks[i++];
        if (!tok) throw new Error("The expression ends too early.");
        if (tok.t === "num") return tok.v;
        if (tok.t === "(") {
            const v = expr();
            expectClose();
            return v;
        }
        if (tok.t === "op" && (tok.v === "-" || tok.v === "+")) {
            const v = power();
            return tok.v === "-" ? -v : v;
        }
        if (tok.t === "id") {
            if (tok.v === "ans") return opts.ans ?? 0;
            if (CONSTS[tok.v] !== undefined) {
                if (!opts.scientific && tok.v !== "pi") throw new Error(`"${tok.v}" is only available in the scientific calculator.`);
                return CONSTS[tok.v];
            }
            const fn = FUNCS[tok.v];
            if (!fn) throw new Error(`Unknown name "${tok.v}".`);
            if (!opts.scientific && !["sqrt", "abs", "round"].includes(tok.v)) throw new Error(`${tok.v}() is only available in the scientific calculator.`);
            if (peek()?.t !== "(") throw new Error(`${tok.v} needs parentheses, e.g. ${tok.v}(2).`);
            i++;
            const args = [expr()];
            while (peek()?.t === ",") {
                i++;
                args.push(expr());
            }
            expectClose();
            let r: number;
            if (TRIG.has(tok.v) && opts.degrees) r = fn((args[0] * Math.PI) / 180);
            else if (INV_TRIG.has(tok.v) && opts.degrees) r = (fn(args[0]) * 180) / Math.PI;
            else r = fn(...args);
            return Math.abs(r) < 1e-15 ? 0 : r;
        }
        throw new Error("Unexpected symbol in the expression.");
    };
    const postfix = (): number => {
        let v = primary();
        while (peek()?.t === "op" && ((peek() as { v: string }).v === "!" || (peek() as { v: string }).v === "%")) {
            const op = (toks[i++] as { v: string }).v;
            if (op === "!") v = factorial(v);
            else if (op === "%") {
                const next = peek();
                if (next && (next.t === "num" || next.t === "(" || next.t === "id")) {
                    i--;
                    break;
                }
                v = v / 100;
            }
        }
        return v;
    };
    const power = (): number => {
        const base = postfix();
        if (peek()?.t === "op" && (peek() as { v: string }).v === "^") {
            i++;
            return base ** power();
        }
        return base;
    };
    const term = (): number => {
        let v = power();
        for (;;) {
            const tok = peek();
            if (tok?.t === "op" && ["*", "/", "%"].includes(tok.v)) {
                i++;
                const rhs = power();
                if (tok.v === "/" && rhs === 0) throw new Error("You can't divide by zero.");
                v = tok.v === "*" ? v * rhs : tok.v === "/" ? v / rhs : v % rhs;
            } else if (tok && (tok.t === "(" || tok.t === "id" || tok.t === "num")) v *= power();
            else return v;
        }
    };
    const expr = (): number => {
        let v = term();
        while (peek()?.t === "op" && ["+", "-"].includes((peek() as { v: string }).v)) {
            const op = (toks[i++] as { v: string }).v;
            v = op === "+" ? v + term() : v - term();
        }
        return v;
    };
    if (!toks.length) throw new Error("Enter an expression.");
    const result = expr();
    if (i < toks.length) throw new Error("There is an extra symbol or a missing operator.");
    return result;
}

const show = (v: number) => (!Number.isFinite(v) ? (Number.isNaN(v) ? "Undefined" : v > 0 ? "∞" : "−∞") : Math.abs(v) >= 1e15 || (Math.abs(v) < 1e-9 && v !== 0) ? v.toExponential(10).replace(/\.?0+e/, "e") : String(Number(v.toPrecision(15))));

export function calculateLines(text: string, values: Record<string, string>, scientific: boolean): StatRow[] {
    const exprs = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (!exprs.length) return [];
    let ans = 0;
    return exprs.slice(0, 200).map((e, idx) => {
        try {
            ans = evaluateExpression(e.replace(/=\s*$/, ""), { degrees: values.angle === "deg", scientific, ans });
            return { label: e, value: `= ${show(ans)}`, primary: idx === exprs.length - 1 };
        } catch (error) {
            return { label: e, value: `Error: ${(error as Error).message}` };
        }
    });
}

// ---------------------------------------------------------------- Transliteration

const CYRILLIC: Record<string, string> = { а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "zh", з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "kh", ц: "ts", ч: "ch", ш: "sh", щ: "shch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya", і: "i", ї: "yi", є: "ye", ґ: "g", ў: "w", ђ: "dj", ј: "j", љ: "lj", њ: "nj", ћ: "c", џ: "dz" };
const GREEK: Record<string, string> = { α: "a", β: "v", γ: "g", δ: "d", ε: "e", ζ: "z", η: "i", θ: "th", ι: "i", κ: "k", λ: "l", μ: "m", ν: "n", ξ: "x", ο: "o", π: "p", ρ: "r", σ: "s", ς: "s", τ: "t", υ: "y", φ: "f", χ: "ch", ψ: "ps", ω: "o", ά: "a", έ: "e", ή: "i", ί: "i", ό: "o", ύ: "y", ώ: "o", ϊ: "i", ϋ: "y", ΐ: "i", ΰ: "y" };

export function transliterate(text: string): string {
    const maps = { ...CYRILLIC, ...GREEK };
    let out = "";
    for (const ch of text) {
        const lower = ch.toLowerCase();
        const mapped = maps[lower];
        if (mapped === undefined) {
            out += ch;
            continue;
        }
        out += ch !== lower && mapped ? mapped[0].toUpperCase() + mapped.slice(1) : mapped;
    }
    return out.normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC");
}

// ---------------------------------------------------------------- Currency

const CURRENCY_NAMES: Record<string, [string, string, string, string]> = {
    USD: ["dollar", "dollars", "cent", "cents"], EUR: ["euro", "euros", "cent", "cents"], GBP: ["pound", "pounds", "penny", "pence"],
    INR: ["rupee", "rupees", "paisa", "paise"], JPY: ["yen", "yen", "sen", "sen"], CAD: ["Canadian dollar", "Canadian dollars", "cent", "cents"],
    AUD: ["Australian dollar", "Australian dollars", "cent", "cents"], CHF: ["franc", "francs", "centime", "centimes"], CNY: ["yuan", "yuan", "fen", "fen"],
    AED: ["dirham", "dirhams", "fils", "fils"], SGD: ["Singapore dollar", "Singapore dollars", "cent", "cents"], ZAR: ["rand", "rand", "cent", "cents"],
};

function indianWords(n: bigint): string {
    if (n < BigInt(100000)) return integerToWords(n);
    const crore = n / BigInt(10000000);
    const lakh = (n % BigInt(10000000)) / BigInt(100000);
    const rest = n % BigInt(100000);
    return [crore > BigInt(0) && `${indianWords(crore)} crore`, lakh > BigInt(0) && `${integerToWords(lakh)} lakh`, rest > BigInt(0) && integerToWords(rest)].filter(Boolean).join(" ");
}

export function amountInWords(fields: Fields): CalcResult {
    return run(() => {
        const raw = (fields.amount ?? "").replace(/[\s,]/g, "");
        const m = /^(\d+)(?:\.(\d{1,2}))?$/.exec(raw);
        if (!m) throw new Error("Enter a positive amount with up to 2 decimals, e.g. 1234.50.");
        const code = fields.currency || "USD";
        const names = CURRENCY_NAMES[code] ?? CURRENCY_NAMES.USD;
        const whole = BigInt(m[1]);
        const cents = Number((m[2] ?? "0").padEnd(2, "0"));
        const system = fields.system === "indian" ? indianWords : integerToWords;
        const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
        const main = `${system(whole)} ${whole === BigInt(1) ? names[0] : names[1]}`;
        const sub = cents ? ` and ${integerToWords(BigInt(cents))} ${cents === 1 ? names[2] : names[3]}` : "";
        return [
            { label: "In words", value: cap(`${main}${sub}`), primary: true },
            { label: "Cheque style", value: `${cap(system(whole))} and ${String(cents).padStart(2, "0")}/100 ${names[1]}` },
            { label: "Uppercase", value: `${main}${sub}`.toUpperCase() + " ONLY" },
        ];
    });
}

export const CURRENCY_CODES = ["USD", "EUR", "GBP", "INR", "JPY", "CAD", "AUD", "CHF", "CNY", "AED", "SGD", "ZAR", "BRL", "MXN", "KRW", "SEK", "NOK", "NZD"];

export function currencyFormat(fields: Fields): CalcResult {
    return run(() => {
        const amount = num(fields, "amount", "Amount");
        const code = (fields.currency || "USD").toUpperCase();
        let fmt: Intl.NumberFormat;
        try {
            fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: code });
        } catch {
            throw new Error(`"${code}" is not an ISO 4217 currency code.`);
        }
        const locales: [string, string][] = [["en-US", "United States"], ["en-GB", "United Kingdom"], ["de-DE", "Germany"], ["fr-FR", "France"], ["en-IN", "India"], ["ja-JP", "Japan"], ["pt-BR", "Brazil"], ["ar-AE", "UAE"]];
        const rows: CalcRow[] = [{ label: "Standard", value: fmt.format(amount), primary: true }];
        for (const [loc, name] of locales) rows.push({ label: name, value: new Intl.NumberFormat(loc, { style: "currency", currency: code }).format(amount) });
        rows.push(
            { label: "Accounting (negative in brackets)", value: new Intl.NumberFormat("en-US", { style: "currency", currency: code, currencySign: "accounting" }).format(amount) },
            { label: "Compact", value: new Intl.NumberFormat("en-US", { style: "currency", currency: code, notation: "compact" }).format(amount) },
            { label: "With code", value: new Intl.NumberFormat("en-US", { style: "currency", currency: code, currencyDisplay: "code" }).format(amount) },
        );
        return rows;
    });
}
