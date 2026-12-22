/**
 * DOM-free statistics and table helpers: descriptive statistics, percentiles,
 * linear regression, the normal distribution, GPA, CSV validation and pivots,
 * mock data, SQL INSERTs and table format conversion.
 */
import { parseCsv, stringifyCsv } from "@/lib/csv";
import type { CalcResult } from "@/lib/finance-calc";
import { randomBelow } from "@/lib/random-tools";
import type { StatRow } from "@/lib/text-stats";

type Opts = Record<string, string>;

const fmt = (v: number, d = 6) => (Number.isFinite(v) ? String(Number(v.toPrecision(12)).toFixed(d)).replace(/\.?0+$/, "") || "0" : "undefined");

export function parseNumbers(text: string): number[] {
    const tokens = text.split(/[\s,;]+/).filter(Boolean);
    return tokens.map((t) => {
        const n = Number(t);
        if (!Number.isFinite(n)) throw new Error(`"${t}" is not a number.`);
        return n;
    });
}

export function quantile(sorted: number[], p: number): number {
    if (!sorted.length) return Number.NaN;
    const pos = (sorted.length - 1) * p;
    const lo = Math.floor(pos);
    const hi = Math.ceil(pos);
    return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
}

export function statistics(text: string): StatRow[] {
    const xs = parseNumbers(text);
    if (!xs.length) return [];
    const n = xs.length;
    const sorted = [...xs].sort((a, b) => a - b);
    const sum = xs.reduce((s, x) => s + x, 0);
    const mean = sum / n;
    const ss = xs.reduce((s, x) => s + (x - mean) ** 2, 0);
    const counts = new Map<number, number>();
    for (const x of xs) counts.set(x, (counts.get(x) ?? 0) + 1);
    const top = Math.max(...counts.values());
    const modes = top > 1 ? [...counts].filter(([, c]) => c === top).map(([x]) => x) : [];
    const sd = Math.sqrt(ss / (n - 1));
    const q1 = quantile(sorted, 0.25);
    const q3 = quantile(sorted, 0.75);
    const m3 = xs.reduce((s, x) => s + (x - mean) ** 3, 0) / n;
    const popSd = Math.sqrt(ss / n);
    return [
        { label: "Count", value: String(n), primary: true },
        { label: "Mean", value: fmt(mean), primary: true },
        { label: "Median", value: fmt(quantile(sorted, 0.5)), primary: true },
        { label: "Mode", value: modes.length ? modes.slice(0, 10).map((x) => fmt(x)).join(", ") : "none (all values unique)" },
        { label: "Sum", value: fmt(sum) },
        { label: "Minimum", value: fmt(sorted[0]) },
        { label: "Maximum", value: fmt(sorted[n - 1]) },
        { label: "Range", value: fmt(sorted[n - 1] - sorted[0]) },
        { label: "Sample standard deviation", value: n > 1 ? fmt(sd) : "n/a (needs 2+ values)" },
        { label: "Population standard deviation", value: fmt(popSd) },
        { label: "Sample variance", value: n > 1 ? fmt(ss / (n - 1)) : "n/a" },
        { label: "Q1 / Q3", value: `${fmt(q1)} / ${fmt(q3)}` },
        { label: "Interquartile range", value: fmt(q3 - q1) },
        { label: "Skewness", value: popSd ? fmt(m3 / popSd ** 3, 4) : "0" },
        { label: "Geometric mean", value: xs.every((x) => x > 0) ? fmt(Math.exp(xs.reduce((s, x) => s + Math.log(x), 0) / n)) : "n/a (needs positive values)" },
        { label: "Standard error", value: n > 1 ? fmt(sd / Math.sqrt(n)) : "n/a" },
    ];
}

export function percentiles(text: string, opts: Opts): StatRow[] {
    const xs = parseNumbers(text);
    if (!xs.length) return [];
    const sorted = [...xs].sort((a, b) => a - b);
    const wanted = (opts.percentiles || "10,25,50,75,90,95,99").split(/[\s,]+/).filter(Boolean).map(Number);
    if (wanted.some((p) => !Number.isFinite(p) || p < 0 || p > 100)) throw new Error("Percentiles must be numbers from 0 to 100.");
    const rows: StatRow[] = wanted.map((p) => ({ label: `P${p}`, value: fmt(quantile(sorted, p / 100)), primary: p === 50 }));
    const value = (opts.value ?? "").trim();
    if (value) {
        const v = Number(value);
        if (!Number.isFinite(v)) throw new Error("The value to rank must be a number.");
        const below = sorted.filter((x) => x < v).length;
        const equal = sorted.filter((x) => x === v).length;
        rows.unshift({ label: `Percentile rank of ${fmt(v)}`, value: `${fmt(((below + 0.5 * equal) / sorted.length) * 100, 2)}%`, primary: true });
    }
    return rows;
}

export function linearRegression(text: string): StatRow[] {
    const pairs = text
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean)
        .map((l, i) => {
            const p = l.split(/[\s,;\t]+/).map(Number);
            if (p.length < 2 || !Number.isFinite(p[0]) || !Number.isFinite(p[1])) throw new Error(`Line ${i + 1} needs an x and a y value, e.g. "3, 7.5".`);
            return [p[0], p[1]] as const;
        });
    if (!pairs.length) return [];
    if (pairs.length < 2) throw new Error("Enter at least two x, y pairs.");
    const n = pairs.length;
    const mx = pairs.reduce((s, [x]) => s + x, 0) / n;
    const my = pairs.reduce((s, [, y]) => s + y, 0) / n;
    const sxy = pairs.reduce((s, [x, y]) => s + (x - mx) * (y - my), 0);
    const sxx = pairs.reduce((s, [x]) => s + (x - mx) ** 2, 0);
    const syy = pairs.reduce((s, [, y]) => s + (y - my) ** 2, 0);
    if (sxx === 0) throw new Error("All x values are the same, so no line can be fitted.");
    const slope = sxy / sxx;
    const intercept = my - slope * mx;
    const rr = syy === 0 ? 1 : sxy / Math.sqrt(sxx * syy);
    const sse = pairs.reduce((s, [x, y]) => s + (y - (intercept + slope * x)) ** 2, 0);
    return [
        { label: "Equation", value: `y = ${fmt(slope, 6)}x ${intercept < 0 ? "−" : "+"} ${fmt(Math.abs(intercept), 6)}`, primary: true },
        { label: "Slope", value: fmt(slope) },
        { label: "Intercept", value: fmt(intercept) },
        { label: "Correlation (r)", value: fmt(rr, 6) },
        { label: "R²", value: fmt(rr * rr, 6), primary: true },
        { label: "Standard error of estimate", value: n > 2 ? fmt(Math.sqrt(sse / (n - 2))) : "n/a (needs 3+ points)" },
        { label: "Points", value: String(n) },
    ];
}

function erf(x: number): number {
    const sign = Math.sign(x);
    const a = Math.abs(x);
    const t = 1 / (1 + 0.3275911 * a);
    const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a);
    return sign * y;
}

export const normalCdf = (x: number, mean = 0, sd = 1) => 0.5 * (1 + erf((x - mean) / (sd * Math.SQRT2)));

export function normalDistribution(fields: Record<string, string>): CalcResult {
    const get = (k: string, label: string, optional = false) => {
        const raw = (fields[k] ?? "").trim();
        if (!raw && optional) return Number.NaN;
        const v = Number(raw);
        if (!raw || !Number.isFinite(v)) throw new Error(`${label} must be a number.`);
        return v;
    };
    try {
        const mean = get("mean", "Mean");
        const sd = get("sd", "Standard deviation");
        if (sd <= 0) throw new Error("Standard deviation must be greater than 0.");
        const x = get("x", "x");
        const x2 = get("x2", "Upper bound", true);
        const z = (x - mean) / sd;
        const below = normalCdf(x, mean, sd);
        const pdf = Math.exp(-0.5 * z * z) / (sd * Math.sqrt(2 * Math.PI));
        const rows = [
            { label: "z-score", value: fmt(z, 4), primary: true },
            { label: `P(X < ${x})`, value: fmt(below, 6), primary: true },
            { label: `P(X > ${x})`, value: fmt(1 - below, 6) },
            { label: "Probability density at x", value: fmt(pdf, 6) },
        ];
        if (Number.isFinite(x2)) {
            const [lo, hi] = x < x2 ? [x, x2] : [x2, x];
            rows.push({ label: `P(${lo} < X < ${hi})`, value: fmt(normalCdf(hi, mean, sd) - normalCdf(lo, mean, sd), 6), primary: true });
        }
        rows.push({ label: "68 / 95 / 99.7% ranges", value: [1, 2, 3].map((k) => `${fmt(mean - k * sd, 4)} to ${fmt(mean + k * sd, 4)}`).join("; ") });
        return { ok: true, rows };
    } catch (error) {
        return { ok: false, error: (error as Error).message };
    }
}

const GRADES: Record<string, number> = { "A+": 4, A: 4, "A-": 3.7, "B+": 3.3, B: 3, "B-": 2.7, "C+": 2.3, C: 2, "C-": 1.7, "D+": 1.3, D: 1, "D-": 0.7, F: 0, E: 0 };

export function gpa(text: string, opts: Opts): StatRow[] {
    const scaleMax = opts.scale === "4.3" ? 4.3 : 4;
    const rows = text
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean)
        .map((l, i) => {
            const parts = l.split(/[\s,;\t]+/);
            const credits = Number(parts[parts.length - 1]);
            const grade = parts.length >= 2 ? parts[parts.length - 2].toUpperCase() : "";
            if (!Number.isFinite(credits) || credits <= 0) throw new Error(`Line ${i + 1}: end the line with the credit hours, e.g. "Calculus A- 4".`);
            let points = GRADES[grade];
            if (grade === "A+" && scaleMax === 4.3) points = 4.3;
            if (points === undefined) {
                const n = Number(grade);
                if (!Number.isFinite(n) || n < 0 || n > scaleMax) throw new Error(`Line ${i + 1}: "${grade}" is not a letter grade (A to F) or a grade point from 0 to ${scaleMax}.`);
                points = n;
            }
            return { credits, points };
        });
    if (!rows.length) return [];
    const credits = rows.reduce((s, x) => s + x.credits, 0);
    const quality = rows.reduce((s, x) => s + x.credits * x.points, 0);
    const value = quality / credits;
    return [
        { label: "GPA", value: value.toFixed(2), primary: true },
        { label: "Courses", value: String(rows.length) },
        { label: "Total credits", value: fmt(credits, 2) },
        { label: "Quality points", value: fmt(quality, 2) },
        { label: "Percent of scale", value: `${((value / scaleMax) * 100).toFixed(1)}%` },
    ];
}

// ---------------------------------------------------------------- CSV validation and pivots

export function validateCsv(text: string, opts: Opts): string {
    if (!text.trim()) return "";
    const delim = { tab: "\t", semicolon: ";", pipe: "|" }[opts.delimiter ?? ""] ?? ",";
    const problems: string[] = [];
    let quote = false;
    let line = 1;
    for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === '"') {
            if (quote && text[i + 1] === '"') i++;
            else {
                if (!quote) {
                    const prev = text[i - 1];
                    if (i > 0 && prev !== delim && prev !== "\n" && prev !== "\r") problems.push(`Line ${line}: a quote starts in the middle of a field.`);
                }
                quote = !quote;
                if (!quote && text[i + 1] !== undefined && ![delim, "\n", "\r"].includes(text[i + 1])) problems.push(`Line ${line}: text follows a closing quote.`);
            }
        } else if (ch === "\n") line++;
    }
    if (quote) problems.push("The file ends inside a quoted field (an opening quote is never closed).");
    let rows: string[][];
    try {
        rows = parseCsv(text.replace(/\r\n?/g, "\n").replace(/\n+$/, ""), delim);
    } catch {
        rows = [text.split(/\r?\n/, 1)[0].split(delim)];
    }
    const header = rows[0] ?? [];
    const seen = new Map<string, number>();
    header.forEach((h, i) => {
        if (!h.trim()) problems.push(`Header column ${i + 1} is empty.`);
        const k = h.trim().toLowerCase();
        if (k && seen.has(k)) problems.push(`Header "${h}" appears twice (columns ${seen.get(k)! + 1} and ${i + 1}).`);
        seen.set(k, i);
    });
    rows.slice(1).forEach((r, i) => {
        if (r.length === 1 && r[0] === "") problems.push(`Row ${i + 2} is empty.`);
        else if (r.length !== header.length) problems.push(`Row ${i + 2} has ${r.length} fields; the header has ${header.length}.`);
    });
    const summary = `${rows.length.toLocaleString("en-US")} rows × ${header.length} columns`;
    if (!problems.length) return `✓ Valid CSV (${summary}).`;
    const shown = problems.slice(0, 200);
    return `✗ ${problems.length} problem${problems.length === 1 ? "" : "s"} found (${summary}):\n${shown.map((p) => `  • ${p}`).join("\n")}${problems.length > 200 ? `\n  …and ${problems.length - 200} more.` : ""}`;
}

export function pivotCsv(text: string, opts: Opts): string {
    const all = parseCsv(text.trim().replace(/\r\n?/g, "\n"));
    if (all.length < 2) throw new Error("Paste CSV with a header row and at least one data row.");
    const [header, ...rows] = all;
    const col = (name: string, label: string) => {
        const want = (name ?? "").trim().toLowerCase();
        let idx = header.findIndex((h) => h.trim().toLowerCase() === want);
        if (idx < 0 && /^\d+$/.test(want)) idx = Number(want) - 1;
        if (idx < 0 || idx >= header.length) throw new Error(`${label} "${name ?? ""}" was not found. Columns: ${header.join(", ")}.`);
        return idx;
    };
    const ri = col(opts.rows, "Row field");
    const ci = (opts.columns ?? "").trim() ? col(opts.columns, "Column field") : -1;
    const agg = opts.agg || "sum";
    const vi = agg === "count" && !(opts.values ?? "").trim() ? -1 : col(opts.values, "Value field");
    const cells = new Map<string, Map<string, number[]>>();
    const colKeys = new Set<string>();
    for (const r of rows) {
        const rk = r[ri] ?? "";
        const ck = ci >= 0 ? r[ci] ?? "" : header[vi] ?? "count";
        colKeys.add(ck);
        const v = vi >= 0 ? Number((r[vi] ?? "").replace(/,/g, "")) : 1;
        if (vi >= 0 && agg !== "count" && !Number.isFinite(v)) continue;
        const rowMap = cells.get(rk) ?? cells.set(rk, new Map()).get(rk)!;
        (rowMap.get(ck) ?? rowMap.set(ck, []).get(ck)!).push(v);
    }
    const reduce = (vs: number[] | undefined) => {
        if (!vs?.length) return "";
        if (agg === "count") return String(vs.length);
        const sum = vs.reduce((s, x) => s + x, 0);
        const value = agg === "avg" ? sum / vs.length : agg === "min" ? Math.min(...vs) : agg === "max" ? Math.max(...vs) : sum;
        return String(Number(value.toFixed(6)));
    };
    const cols = [...colKeys].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    const out = [[header[ri], ...cols], ...[...cells.keys()].sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).map((rk) => [rk, ...cols.map((ck) => reduce(cells.get(rk)?.get(ck)))])];
    return stringifyCsv(out);
}

// ---------------------------------------------------------------- Mock data

const FIRST = ["Ava", "Liam", "Maya", "Noah", "Zara", "Ethan", "Leah", "Omar", "Iris", "Leo", "Nina", "Arjun", "Chloe", "Mateo", "Sofia", "Kai", "Amara", "Lucas", "Priya", "Jonah"];
const LAST = ["Smith", "Garcia", "Chen", "Patel", "Kim", "Nguyen", "Muller", "Silva", "Okafor", "Rossi", "Kowalski", "Haddad", "Tanaka", "Novak", "Ivanova", "Dubois", "Sato", "Mensah", "Lopez", "Singh"];
const CITIES = ["Lisbon", "Austin", "Pune", "Osaka", "Nairobi", "Toronto", "Berlin", "Melbourne", "Bogotá", "Seoul", "Dublin", "Cape Town", "Oslo", "Lima", "Hanoi"];
const COUNTRIES = ["Portugal", "United States", "India", "Japan", "Kenya", "Canada", "Germany", "Australia", "Colombia", "South Korea", "Ireland", "South Africa", "Norway", "Peru", "Vietnam"];
const COMPANIES = ["Acme", "Globex", "Initech", "Umbrella", "Stark", "Wayne", "Hooli", "Vandelay", "Soylent", "Wonka"];
const WORDS = ["alpha", "bravo", "cedar", "delta", "ember", "fable", "grove", "harbor", "indigo", "juniper", "kestrel", "lumen", "meadow", "nimbus", "orchid", "pixel", "quartz", "river", "summit", "tundra"];

const pick = <T>(xs: T[]) => xs[randomBelow(xs.length)];

function mockValue(type: string, i: number): unknown {
    const first = pick(FIRST);
    const last = pick(LAST);
    switch (type) {
        case "id": return i + 1;
        case "uuid": return crypto.randomUUID();
        case "name": return `${first} ${last}`;
        case "first_name": return first;
        case "last_name": return last;
        case "email": return `${first}.${last}${randomBelow(100)}@example.com`.toLowerCase();
        case "phone": return `+1-555-${String(randomBelow(900) + 100)}-${String(randomBelow(9000) + 1000)}`;
        case "city": return pick(CITIES);
        case "country": return pick(COUNTRIES);
        case "company": return `${pick(COMPANIES)} ${pick(["Inc", "Ltd", "GmbH", "LLC", "Co"])}`;
        case "int": case "number": return randomBelow(1000);
        case "float": case "price": return Number((randomBelow(100000) / 100).toFixed(2));
        case "bool": case "boolean": return randomBelow(2) === 1;
        case "date": return new Date(Date.UTC(2020, 0, 1) + randomBelow(6 * 365) * 86400000).toISOString().slice(0, 10);
        case "datetime": return new Date(Date.UTC(2020, 0, 1) + randomBelow(6 * 365 * 86400) * 1000).toISOString();
        case "word": return pick(WORDS);
        case "sentence": return `${Array.from({ length: 6 + randomBelow(6) }, () => pick(WORDS)).join(" ")}.`.replace(/^./, (c) => c.toUpperCase());
        case "url": return `https://${pick(WORDS)}.example.com/${pick(WORDS)}`;
        case "ip": return `192.0.2.${randomBelow(254) + 1}`;
        case "color": return `#${randomBelow(0xffffff + 1).toString(16).padStart(6, "0")}`;
        case "age": return 18 + randomBelow(63);
        case "zip": return String(randomBelow(90000) + 10000);
        default: {
            const choices = /^enum\((.+)\)$/.exec(type);
            if (choices) return pick(choices[1].split("|").map((s) => s.trim()));
            throw new Error(`Unknown field type "${type}". Use id, uuid, name, first_name, last_name, email, phone, city, country, company, int, float, price, bool, date, datetime, word, sentence, url, ip, color, age, zip or enum(a|b|c).`);
        }
    }
}

export function mockData(fields: Record<string, string>, defaultFormat = "json"): string {
    const count = Number((fields.count ?? "").trim() || 10);
    if (!Number.isInteger(count) || count < 1 || count > 10000) throw new Error("Rows must be a whole number from 1 to 10,000.");
    const schema = (fields.schema ?? "id:id, name:name, email:email").split(/[,\n]/).map((s) => s.trim()).filter(Boolean).map((s) => {
        const [name, type] = s.includes(":") ? [s.slice(0, s.indexOf(":")).trim(), s.slice(s.indexOf(":") + 1).trim()] : [s, s];
        if (!name) throw new Error(`"${s}" needs a field name, like email:email.`);
        return { name, type: type.toLowerCase() };
    });
    if (!schema.length) throw new Error("List at least one field, like id:id, name:name, email:email.");
    const records = Array.from({ length: count }, (_, i) => Object.fromEntries(schema.map((f) => [f.name, mockValue(f.type, i)])));
    const format = fields.format || defaultFormat;
    if (format === "csv") return stringifyCsv([schema.map((f) => f.name), ...records.map((r) => schema.map((f) => String(r[f.name])))]);
    if (format === "ndjson") return records.map((r) => JSON.stringify(r)).join("\n");
    if (format === "sql") return records.map((r) => `INSERT INTO "mock" (${schema.map((f) => `"${f.name}"`).join(", ")}) VALUES (${schema.map((f) => (typeof r[f.name] === "number" ? r[f.name] : typeof r[f.name] === "boolean" ? String(r[f.name]).toUpperCase() : `'${String(r[f.name]).replace(/'/g, "''")}'`)).join(", ")});`).join("\n");
    return JSON.stringify(records, null, 2);
}

// ---------------------------------------------------------------- Table formats

function readTable(text: string, from: string): string[][] {
    const t = text.trim();
    const kind = from === "auto" ? (t.startsWith("[") ? "json" : /^\s*\|/.test(t) ? "markdown" : /<table/i.test(t) ? "html" : t.split("\n", 1)[0].includes("\t") ? "tsv" : "csv") : from;
    if (kind === "json") {
        let data: unknown;
        try {
            data = JSON.parse(t);
        } catch {
            throw new Error("The JSON is not valid.");
        }
        if (!Array.isArray(data)) throw new Error("JSON input must be an array of objects or of arrays.");
        if (data.every(Array.isArray)) return (data as unknown[][]).map((r) => r.map((c) => (c === null ? "" : typeof c === "object" ? JSON.stringify(c) : String(c))));
        const keys = [...new Set(data.flatMap((r) => (r && typeof r === "object" ? Object.keys(r) : [])))];
        return [keys, ...data.map((r) => keys.map((k) => { const v = (r as Record<string, unknown>)[k]; return v === null || v === undefined ? "" : typeof v === "object" ? JSON.stringify(v) : String(v); }))];
    }
    if (kind === "markdown") {
        return t
            .split(/\r?\n/)
            .filter((l) => l.trim().startsWith("|") && !/^\s*\|?\s*:?-{2,}/.test(l))
            .map((l) => l.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, "|")));
    }
    if (kind === "html") return htmlTableRows(t)[0] ?? [];
    return parseCsv(t.replace(/\r\n?/g, "\n"), kind === "tsv" ? "\t" : ",");
}

export function convertTable(text: string, opts: Opts): string {
    if (!text.trim()) return "";
    const rows = readTable(text, opts.from || "auto");
    if (!rows.length) throw new Error("No table rows found.");
    const width = Math.max(...rows.map((r) => r.length));
    const norm = rows.map((r) => [...r, ...Array(width - r.length).fill("")]);
    const [header, ...body] = norm;
    const to = opts.to || "markdown";
    if (to === "csv") return stringifyCsv(norm);
    if (to === "tsv") return norm.map((r) => r.map((c) => c.replace(/[\t\n]/g, " ")).join("\t")).join("\n");
    if (to === "json") return JSON.stringify(body.map((r) => Object.fromEntries(header.map((h, i) => [h || `column_${i + 1}`, r[i]]))), null, 2);
    if (to === "html") {
        const e = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        return ["<table>", "  <thead>", `    <tr>${header.map((h) => `<th>${e(h)}</th>`).join("")}</tr>`, "  </thead>", "  <tbody>", ...body.map((r) => `    <tr>${r.map((c) => `<td>${e(c)}</td>`).join("")}</tr>`), "  </tbody>", "</table>"].join("\n");
    }
    if (to === "ascii") {
        const sizes = header.map((_, i) => Math.max(...norm.map((r) => r[i].length)));
        const line = `+${sizes.map((s) => "-".repeat(s + 2)).join("+")}+`;
        const fmtRow = (r: string[]) => `| ${r.map((c, i) => c.padEnd(sizes[i])).join(" | ")} |`;
        return [line, fmtRow(header), line, ...body.map(fmtRow), line].join("\n");
    }
    const sizes = header.map((_, i) => Math.max(3, ...norm.map((r) => r[i].replace(/\|/g, "\\|").length)));
    const fmtRow = (r: string[]) => `| ${r.map((c, i) => c.replace(/\|/g, "\\|").padEnd(sizes[i])).join(" | ")} |`;
    return [fmtRow(header), `| ${sizes.map((s) => "-".repeat(s)).join(" | ")} |`, ...body.map(fmtRow)].join("\n");
}

const decode = (s: string) =>
    s
        .replace(/<br\s*\/?>/gi, " ")
        .replace(/<[^>]+>/g, "")
        .replace(/&nbsp;/g, " ")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;|&apos;/g, "'")
        .replace(/&#(\d+);/g, (_, d: string) => String.fromCodePoint(Number(d)))
        .replace(/&amp;/g, "&")
        .replace(/\s+/g, " ")
        .trim();

export function htmlTableRows(html: string): string[][][] {
    const tables = html.match(/<table\b[\s\S]*?<\/table>/gi) ?? [];
    return tables.map((table) =>
        (table.match(/<tr\b[\s\S]*?(?=<tr\b|<\/table>|<\/tbody>|<\/thead>|<\/tfoot>)/gi) ?? []).map((tr) => {
            const cells: string[] = [];
            for (const m of tr.matchAll(/<(td|th)\b([^>]*)>([\s\S]*?)(?=<\/?(?:td|th|tr)\b|$)/gi)) {
                const span = Number(/colspan\s*=\s*["']?(\d+)/i.exec(m[2])?.[1] ?? 1);
                const value = decode(m[3]);
                cells.push(value, ...Array(Math.max(0, Math.min(span, 100) - 1)).fill(""));
            }
            return cells;
        }).filter((r) => r.length),
    );
}

export function htmlTableToCsv(text: string, opts: Opts): string {
    if (!text.trim()) return "";
    const tables = htmlTableRows(text);
    if (!tables.length) throw new Error("No <table> element was found in the HTML.");
    const which = Number(opts.table || 1);
    if (opts.table === "all") return tables.map((t, i) => `# Table ${i + 1}\n${stringifyCsv(t)}`).join("\n\n");
    if (!Number.isInteger(which) || which < 1 || which > tables.length) throw new Error(`There ${tables.length === 1 ? "is 1 table" : `are ${tables.length} tables`}; choose a number from 1 to ${tables.length}.`);
    return stringifyCsv(tables[which - 1]);
}

export function sqlInsertFromTable(text: string, opts: Opts): string {
    if (!text.trim()) return "";
    const rows = readTable(text, "auto");
    if (rows.length < 2) throw new Error("Paste CSV, TSV, JSON or a Markdown table with a header row and data rows.");
    const [header, ...body] = rows;
    const dialect = opts.dialect || "postgres";
    const q = (n: string) => (dialect === "mysql" ? `\`${n.replace(/`/g, "``")}\`` : dialect === "sqlserver" ? `[${n.replace(/]/g, "]]")}]` : `"${n.replace(/"/g, '""')}"`);
    const table = (opts.table ?? "").trim() || "my_table";
    const cols = header.map((h, i) => q(h.trim() || `column_${i + 1}`)).join(", ");
    const val = (v: string) => (v === "" || /^null$/i.test(v) ? "NULL" : /^-?(0|[1-9]\d*)(\.\d+)?$/.test(v) ? v : /^(true|false)$/i.test(v) ? v.toUpperCase() : `'${v.replace(/'/g, "''")}'`);
    const values = body.map((r) => `(${header.map((_, i) => val(r[i] ?? "")).join(", ")})`);
    const size = Math.max(1, Number(opts.batch || 1));
    const out: string[] = [];
    for (let i = 0; i < values.length; i += size) {
        const chunk = values.slice(i, i + size);
        out.push(chunk.length === 1 ? `INSERT INTO ${q(table)} (${cols}) VALUES ${chunk[0]};` : `INSERT INTO ${q(table)} (${cols}) VALUES\n  ${chunk.join(",\n  ")};`);
    }
    return out.join("\n");
}
