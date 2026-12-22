/**
 * DOM-free developer helpers: regular expressions, user agents, cron, semver
 * ranges, CSS specificity, IPv4 subnets, HTTP snippet generators and simple
 * formatters. Each function returns text or stat rows and throws an Error
 * that says what to fix.
 */
import { parseCsv } from "@/lib/csv";
import type { StatRow } from "@/lib/text-stats";

type Opts = Record<string, string>;
const lines = (text: string) => text.split(/\r?\n/);

// ---------------------------------------------------------------- Regex

export function buildRegex(pattern: string, flags: string): RegExp {
    if (!pattern) throw new Error("Enter a regular expression pattern.");
    const clean = [...new Set(flags.replace(/[^dgimsuyv]/g, ""))].join("");
    try {
        return new RegExp(pattern, clean.includes("g") ? clean : `${clean}g`);
    } catch (error) {
        throw new Error(`Invalid pattern: ${(error as Error).message.replace(/^Invalid regular expression: /, "")}`);
    }
}

function matchesOf(text: string, re: RegExp, limit = 5000): RegExpMatchArray[] {
    const out: RegExpMatchArray[] = [];
    for (const m of text.matchAll(re)) {
        out.push(m);
        if (out.length >= limit) break;
    }
    return out;
}

export function regexTest(text: string, opts: Opts): string {
    const re = buildRegex(opts.pattern ?? "", opts.flags ?? "g");
    const found = matchesOf(text, re);
    if (!found.length) return "No matches.";
    const out = [`${found.length}${found.length >= 5000 ? "+" : ""} match${found.length === 1 ? "" : "es"}`];
    found.slice(0, 500).forEach((m, i) => {
        out.push(`\n#${i + 1} at ${m.index}: ${JSON.stringify(m[0])}`);
        m.slice(1).forEach((g, gi) => out.push(`   group ${gi + 1}: ${g === undefined ? "(not matched)" : JSON.stringify(g)}`));
        for (const [name, value] of Object.entries(m.groups ?? {})) out.push(`   ${name}: ${value === undefined ? "(not matched)" : JSON.stringify(value)}`);
    });
    if (found.length > 500) out.push(`\n…and ${found.length - 500} more.`);
    return out.join("\n");
}

export function regexExtract(text: string, opts: Opts): string {
    const re = buildRegex(opts.pattern ?? "", opts.flags ?? "g");
    const group = (opts.group ?? "").trim();
    let values = matchesOf(text, re, 100000).map((m) => {
        if (!group || group === "0") return m[0];
        if (/^\d+$/.test(group)) return m[Number(group)] ?? "";
        return m.groups?.[group] ?? "";
    });
    if (opts.unique === "true") values = [...new Set(values)];
    return values.join(opts.join === "comma" ? ", " : "\n");
}

export function regexSplit(text: string, opts: Opts): string {
    const pattern = opts.pattern ?? "";
    if (!pattern) throw new Error("Enter a pattern to split on.");
    let re: RegExp;
    try {
        re = new RegExp(pattern, (opts.flags ?? "").replace(/[^imsuv]/g, ""));
    } catch (error) {
        throw new Error(`Invalid pattern: ${(error as Error).message}`);
    }
    let parts = text.split(re).filter((p) => p !== undefined);
    if (opts.trim === "true") parts = parts.map((p) => p.trim());
    if (opts.empty === "true") parts = parts.filter((p) => p !== "");
    return parts.join("\n");
}

const TOKEN_HELP: [RegExp, (m: string) => string][] = [
    [/^\\d/, () => "a digit (0-9)"], [/^\\D/, () => "any character that is not a digit"], [/^\\w/, () => "a word character (letter, digit or _)"],
    [/^\\W/, () => "a non-word character"], [/^\\s/, () => "a whitespace character"], [/^\\S/, () => "a non-whitespace character"],
    [/^\\b/, () => "a word boundary"], [/^\\B/, () => "a position that is not a word boundary"], [/^\\n/, () => "a line feed"], [/^\\t/, () => "a tab"],
    [/^\\u\{[0-9a-fA-F]+\}|^\\u[0-9a-fA-F]{4}/, (m) => `the character ${m}`], [/^\\x[0-9a-fA-F]{2}/, (m) => `the character ${m}`],
    [/^\\p\{[^}]+\}/, (m) => `a character with Unicode property ${m.slice(3, -1)}`], [/^\\P\{[^}]+\}/, (m) => `a character without Unicode property ${m.slice(3, -1)}`],
    [/^\\k<[^>]+>/, (m) => `the text matched by group "${m.slice(3, -1)}"`], [/^\\[1-9]\d*/, (m) => `the text matched by group ${m.slice(1)}`],
    [/^\\./, (m) => `a literal "${m[1]}"`], [/^\[\^?(?:\\.|[^\]\\])*\]/, (m) => (m[1] === "^" ? `any character except ${m.slice(2, -1)}` : `one of ${m.slice(1, -1)}`)],
    [/^\(\?<([A-Za-z_]\w*)>/, (m) => `start of capture group "${m.slice(3, -1)}"`], [/^\(\?:/, () => "start of a non-capturing group"],
    [/^\(\?=/, () => "start of a lookahead (must be followed by)"], [/^\(\?!/, () => "start of a negative lookahead (must not be followed by)"],
    [/^\(\?<=/, () => "start of a lookbehind (must be preceded by)"], [/^\(\?<!/, () => "start of a negative lookbehind (must not be preceded by)"],
    [/^\(/, () => "start of a capture group"], [/^\)/, () => "end of group"], [/^\|/, () => "OR (either side may match)"],
    [/^\^/, () => "start of the string (or line with the m flag)"], [/^\$/, () => "end of the string (or line with the m flag)"], [/^\./, () => "any character except a line break"],
    [/^\{\d+(,\d*)?\}\??/, (m) => { const [a, b] = m.replace(/[{}?]/g, "").split(","); return `repeat the previous item ${b === undefined ? `exactly ${a}` : b === "" ? `${a} or more` : `${a} to ${b}`} times${m.endsWith("?") ? " (as few as possible)" : ""}`; }],
    [/^[*+?]\??/, (m) => `${{ "*": "zero or more", "+": "one or more", "?": "optional (zero or one)" }[m[0]]} of the previous item${m.length > 1 ? " (as few as possible)" : ""}`],
];

export function explainRegex(text: string): string {
    let pattern = text.trim();
    if (!pattern) return "";
    let flags = "";
    const literal = /^\/([\s\S]+)\/([a-z]*)$/.exec(pattern);
    if (literal) [pattern, flags] = [literal[1], literal[2]];
    try {
        new RegExp(pattern, flags);
    } catch (error) {
        throw new Error(`Invalid pattern: ${(error as Error).message}`);
    }
    const out: string[] = [];
    let depth = 0;
    let rest = pattern;
    while (rest) {
        let matched = false;
        for (const [re, describe] of TOKEN_HELP) {
            const m = re.exec(rest);
            if (!m) continue;
            if (m[0] === ")") depth = Math.max(0, depth - 1);
            out.push(`${"  ".repeat(depth)}${m[0].padEnd(12)} ${describe(m[0])}`);
            if (m[0].startsWith("(")) depth++;
            rest = rest.slice(m[0].length);
            matched = true;
            break;
        }
        if (!matched) {
            const lit = /^[^\\[\](){}|^$.*+?]+/.exec(rest)?.[0] ?? rest[0];
            out.push(`${"  ".repeat(depth)}${lit.padEnd(12)} the literal text "${lit}"`);
            rest = rest.slice(lit.length);
        }
    }
    const flagNames: Record<string, string> = { g: "global (find all matches)", i: "ignore case", m: "multiline (^ and $ match at line breaks)", s: "dotAll (. matches line breaks)", u: "Unicode", y: "sticky", d: "match indices", v: "Unicode sets" };
    if (flags) out.push("", `Flags: ${[...flags].map((f) => flagNames[f] ?? f).join(", ")}`);
    return out.join("\n");
}

const PATTERNS: [string, string, string][] = [
    ["Email address", "^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$", "name@example.com"],
    ["URL (http/https)", "^https?:\\/\\/[\\w.-]+(?:\\.[\\w.-]+)+(?:[\\/?#][^\\s]*)?$", "https://example.com/path?q=1"],
    ["IPv4 address", "^(?:(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)$", "192.168.1.10"],
    ["IPv6 address (full)", "^(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$", "2001:0db8:0000:0000:0000:ff00:0042:8329"],
    ["Hex colour", "^#(?:[0-9a-fA-F]{3}){1,2}$", "#1e90ff"],
    ["Date (YYYY-MM-DD)", "^\\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\\d|3[01])$", "2025-03-14"],
    ["Time (24-hour HH:MM)", "^(?:[01]\\d|2[0-3]):[0-5]\\d$", "23:59"],
    ["ISO 8601 date-time", "^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}(?::\\d{2}(?:\\.\\d+)?)?(?:Z|[+-]\\d{2}:\\d{2})$", "2025-03-14T12:30:00Z"],
    ["UUID", "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$", "123e4567-e89b-42d3-a456-426614174000"],
    ["Slug", "^[a-z0-9]+(?:-[a-z0-9]+)*$", "my-blog-post"],
    ["Username (3-16, letters, digits, _ -)", "^[A-Za-z0-9_-]{3,16}$", "dev_user-1"],
    ["Strong password (8+, upper, lower, digit, symbol)", "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^\\w\\s]).{8,}$", "Str0ng!Pass"],
    ["Phone (E.164)", "^\\+[1-9]\\d{6,14}$", "+14155552671"],
    ["US ZIP code", "^\\d{5}(?:-\\d{4})?$", "94103-1234"],
    ["UK postcode", "^[A-Z]{1,2}\\d[A-Z\\d]? ?\\d[A-Z]{2}$", "SW1A 1AA"],
    ["Credit card (digits only)", "^\\d{13,19}$", "4111111111111111"],
    ["Semantic version", "^v?(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:-[\\w.-]+)?(?:\\+[\\w.-]+)?$", "1.4.2-beta.1"],
    ["Integer", "^-?\\d+$", "-42"],
    ["Decimal number", "^-?\\d+(?:\\.\\d+)?$", "3.14"],
    ["Whitespace at line ends", "[ \\t]+$", "text   "],
    ["Duplicate consecutive words", "\\b(\\w+)\\s+\\1\\b", "the the"],
    ["HTML tag", "<\\/?[a-zA-Z][^>]*>", "<div class=\"x\">"],
    ["MAC address", "^(?:[0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}$", "00:1A:2B:3C:4D:5E"],
    ["Domain name", "^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\\.)+[a-zA-Z]{2,}$", "sub.example.co.uk"],
    ["Hashtag", "#[\\p{L}\\p{N}_]+", "#webdev"],
    ["JWT", "^[A-Za-z0-9_-]+\\.[A-Za-z0-9_-]+\\.[A-Za-z0-9_-]*$", "eyJhbGciOi...x.y"],
];

export function regexLibrary(text: string): string {
    const q = text.trim().toLowerCase();
    const found = PATTERNS.filter(([name, pattern]) => !q || name.toLowerCase().includes(q) || pattern.toLowerCase().includes(q));
    if (!found.length) return `No pattern matches "${text.trim()}".`;
    return found.map(([name, pattern, example]) => `${name}\n  /${pattern}/${pattern.includes("\\p{") ? "u" : ""}\n  e.g. ${example}`).join("\n\n");
}

// ---------------------------------------------------------------- User agent

export function parseUserAgent(text: string): StatRow[] {
    const ua = text.trim();
    if (!ua) return [];
    const v = (re: RegExp) => re.exec(ua)?.[1]?.replace(/_/g, ".");
    let browser = "Unknown";
    let version: string | undefined;
    const checks: [string, RegExp][] = [
        ["Edge", /Edg(?:e|A|iOS)?\/([\d.]+)/], ["Opera", /(?:OPR|Opera)\/([\d.]+)/], ["Samsung Internet", /SamsungBrowser\/([\d.]+)/],
        ["Vivaldi", /Vivaldi\/([\d.]+)/], ["Yandex", /YaBrowser\/([\d.]+)/], ["Firefox", /(?:Firefox|FxiOS)\/([\d.]+)/],
        ["Chrome", /(?:Chrome|CriOS)\/([\d.]+)/], ["Safari", /Version\/([\d.]+).*Safari/], ["Internet Explorer", /(?:MSIE |rv:)([\d.]+)\) like Gecko|MSIE ([\d.]+)/],
    ];
    for (const [name, re] of checks) {
        const m = re.exec(ua);
        if (m) {
            browser = name;
            version = m[1] ?? m[2];
            break;
        }
    }
    let os = "Unknown";
    if (/Windows NT 10/.test(ua)) os = "Windows 10/11";
    else if (/Windows NT 6\.3/.test(ua)) os = "Windows 8.1";
    else if (/Windows NT 6\.1/.test(ua)) os = "Windows 7";
    else if (/Windows/.test(ua)) os = "Windows";
    else if (/iPhone|iPad|iPod/.test(ua)) os = `iOS ${v(/OS ([\d_]+)/) ?? ""}`.trim();
    else if (/Mac OS X/.test(ua)) os = `macOS ${v(/Mac OS X ([\d_.]+)/) ?? ""}`.trim();
    else if (/Android/.test(ua)) os = `Android ${v(/Android ([\d.]+)/) ?? ""}`.trim();
    else if (/CrOS/.test(ua)) os = "ChromeOS";
    else if (/Linux/.test(ua)) os = "Linux";
    const bot = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|curl|wget|python-requests|httpclient|postman/i.test(ua);
    const device = bot ? "Bot / crawler" : /iPad|Tablet|Tab\b/.test(ua) || (/Android/.test(ua) && !/Mobile/.test(ua)) ? "Tablet" : /Mobi|iPhone|iPod|Android/.test(ua) ? "Mobile" : "Desktop";
    const engine = /Gecko\/\d/.test(ua) && /Firefox/.test(ua) ? "Gecko" : /AppleWebKit/.test(ua) ? (/Chrome|CriOS|Edg/.test(ua) ? "Blink" : "WebKit") : /Trident/.test(ua) ? "Trident" : "Unknown";
    return [
        { label: "Browser", value: `${browser}${version ? ` ${version}` : ""}`, primary: true },
        { label: "Operating system", value: os, primary: true },
        { label: "Device type", value: device },
        { label: "Rendering engine", value: engine },
        { label: "Bot", value: bot ? `yes (${/([\w-]*(?:bot|crawl|spider)[\w-]*)/i.exec(ua)?.[1] ?? "automated client"})` : "no" },
    ];
}

// ---------------------------------------------------------------- Cron

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MACROS: Record<string, string> = { "@yearly": "0 0 1 1 *", "@annually": "0 0 1 1 *", "@monthly": "0 0 1 * *", "@weekly": "0 0 * * 0", "@daily": "0 0 * * *", "@midnight": "0 0 * * *", "@hourly": "0 * * * *" };

function cronField(raw: string, min: number, max: number, label: string, names?: string[]): Set<number> {
    const out = new Set<number>();
    for (const part of raw.toLowerCase().split(",")) {
        const [range, stepRaw] = part.split("/");
        const step = stepRaw === undefined ? 1 : Number(stepRaw);
        if (!Number.isInteger(step) || step < 1) throw new Error(`Bad step "${stepRaw}" in the ${label} field.`);
        const val = (s: string) => {
            const idx = names?.indexOf(s.slice(0, 3)) ?? -1;
            const n = idx >= 0 ? idx + (min === 1 ? 1 : 0) : Number(s);
            if (!Number.isInteger(n) || n < min || n > max + (label === "day of week" ? 1 : 0)) throw new Error(`"${s}" is out of range for the ${label} field (${min}-${max}).`);
            return label === "day of week" && n === 7 ? 0 : n;
        };
        let lo: number, hi: number;
        if (range === "*" || range === "?") [lo, hi] = [min, max];
        else if (range.includes("-")) [lo, hi] = range.split("-").map(val) as [number, number];
        else [lo, hi] = [val(range), stepRaw === undefined ? val(range) : max];
        if (lo > hi) throw new Error(`Range ${range} in the ${label} field runs backwards.`);
        for (let i = lo; i <= hi; i += step) out.add(i);
    }
    return out;
}

function describeField(raw: string, unit: string, names?: string[]): string {
    if (raw === "*" || raw === "?") return `every ${unit}`;
    if (/^\*\/\d+$/.test(raw)) return `every ${raw.slice(2)} ${unit}s`;
    const show = (s: string) => (names && /^\d+$/.test(s) ? names[Number(s) % names.length] : names ? names[[...names].map((n) => n.slice(0, 3).toLowerCase()).indexOf(s.slice(0, 3).toLowerCase())] ?? s : s);
    return `${unit} ${raw.split(",").map((p) => p.split("-").map(show).join(" to ")).join(", ")}`;
}

export function explainCron(text: string, now = new Date()): string {
    let expr = text.trim();
    if (!expr) return "";
    expr = MACROS[expr.toLowerCase()] ?? expr;
    const parts = expr.split(/\s+/);
    if (parts.length === 6) parts.shift();
    if (parts.length !== 5) throw new Error("A cron expression has 5 fields: minute hour day-of-month month day-of-week (e.g. */15 9-17 * * 1-5).");
    const [mi, ho, dom, mo, dow] = parts;
    const minutes = cronField(mi, 0, 59, "minute");
    const hours = cronField(ho, 0, 23, "hour");
    const days = cronField(dom, 1, 31, "day of month");
    const months = cronField(mo, 1, 12, "month", MONTHS);
    const weekdays = cronField(dow, 0, 6, "day of week", DAYS);
    let when: string;
    if (/^\d+$/.test(mi) && /^\d+$/.test(ho)) when = `At ${ho.padStart(2, "0")}:${mi.padStart(2, "0")}`;
    else when = `${describeField(mi, "minute")[0].toUpperCase()}${describeField(mi, "minute").slice(1)}, ${describeField(ho, "hour")}`;
    const extra: string[] = [];
    if (dom !== "*" && dom !== "?") extra.push(`on ${describeField(dom, "day-of-month")}`);
    if (mo !== "*") extra.push(`in ${describeField(mo, "month", MONTH_NAMES).replace(/^month /, "")}`);
    if (dow !== "*" && dow !== "?") extra.push(`on ${describeField(dow, "weekday", DAY_NAMES).replace(/^weekday /, "")}`);
    const restrictDom = dom !== "*" && dom !== "?";
    const restrictDow = dow !== "*" && dow !== "?";
    const runs: string[] = [];
    const t = new Date(now.getTime());
    t.setSeconds(0, 0);
    t.setMinutes(t.getMinutes() + 1);
    for (let i = 0; i < 527040 && runs.length < 5; i++) {
        const dayOk = restrictDom && restrictDow ? days.has(t.getDate()) || weekdays.has(t.getDay()) : days.has(t.getDate()) && weekdays.has(t.getDay());
        if (months.has(t.getMonth() + 1) && dayOk && hours.has(t.getHours()) && minutes.has(t.getMinutes())) {
            runs.push(t.toLocaleString("en-US", { weekday: "short", year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }));
        }
        t.setMinutes(t.getMinutes() + 1);
    }
    return [`${[when, ...extra].join(" ")}.`, "", "Next runs (your local time):", ...(runs.length ? runs.map((r) => `  ${r}`) : ["  none within the next year"])].join("\n");
}

// ---------------------------------------------------------------- Semver ranges

type Ver = [number, number, number, string[]];

function parseVer(raw: string): Ver {
    const m = /^v?(\d+)(?:\.(\d+))?(?:\.(\d+))?(?:-([0-9A-Za-z.-]+))?(?:\+[0-9A-Za-z.-]+)?$/.exec(raw.trim());
    if (!m) throw new Error(`"${raw.trim()}" is not a version like 1.2.3.`);
    return [Number(m[1]), Number(m[2] ?? 0), Number(m[3] ?? 0), m[4] ? m[4].split(".") : []];
}

export function compareVersions(a: Ver, b: Ver): number {
    for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return (a[i] as number) < (b[i] as number) ? -1 : 1;
    const [pa, pb] = [a[3], b[3]];
    if (!pa.length || !pb.length) return pa.length === pb.length ? 0 : pa.length ? -1 : 1;
    for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
        if (pa[i] === undefined) return -1;
        if (pb[i] === undefined) return 1;
        const [na, nb] = [/^\d+$/.test(pa[i]), /^\d+$/.test(pb[i])];
        if (na && nb && Number(pa[i]) !== Number(pb[i])) return Number(pa[i]) < Number(pb[i]) ? -1 : 1;
        if (na !== nb) return na ? -1 : 1;
        if (pa[i] !== pb[i]) return pa[i] < pb[i] ? -1 : 1;
    }
    return 0;
}

function satisfiesComparator(v: Ver, comp: string): boolean {
    const c = comp.trim();
    if (!c || c === "*" || c === "x") return true;
    const m = /^(\^|~|>=|<=|>|<|=)?\s*v?([\dxX*]+)(?:\.([\dxX*]+))?(?:\.([\dxX*]+))?(-[0-9A-Za-z.-]+)?$/.exec(c);
    if (!m) throw new Error(`"${c}" is not a valid range part.`);
    const op = m[1] ?? "";
    const wild = (s?: string) => s === undefined || /^[xX*]$/.test(s);
    const major = Number(m[2]);
    const minor = wild(m[3]) ? null : Number(m[3]);
    const patch = wild(m[4]) ? null : Number(m[4]);
    const base: Ver = [major, minor ?? 0, patch ?? 0, m[5] ? m[5].slice(1).split(".") : []];
    const cmp = compareVersions(v, base);
    if (op === "^") {
        const upper: Ver = major > 0 || minor === null ? [major + 1, 0, 0, []] : (minor ?? 0) > 0 || patch === null ? [0, (minor ?? 0) + 1, 0, []] : [0, 0, (patch ?? 0) + 1, []];
        return cmp >= 0 && compareVersions(v, upper) < 0;
    }
    if (op === "~") {
        const upper: Ver = minor === null ? [major + 1, 0, 0, []] : [major, minor + 1, 0, []];
        return cmp >= 0 && compareVersions(v, upper) < 0;
    }
    if (op === ">") return cmp > 0;
    if (op === ">=") return cmp >= 0;
    if (op === "<") return cmp < 0;
    if (op === "<=") return cmp <= 0;
    if (minor === null) return v[0] === major;
    if (patch === null) return v[0] === major && v[1] === minor;
    return cmp === 0;
}

export function satisfiesRange(version: string, range: string): boolean {
    const v = parseVer(version);
    return range.split("||").some((set) => {
        const hyphen = /^\s*(\S+)\s+-\s+(\S+)\s*$/.exec(set);
        if (hyphen) return compareVersions(v, parseVer(hyphen[1])) >= 0 && compareVersions(v, parseVer(hyphen[2])) <= 0;
        const comps = set.trim().replace(/(>=|<=|>|<|=|\^|~)\s+/g, "$1").split(/\s+/).filter(Boolean);
        if (v[3].length && !comps.some((c) => /-/.test(c))) return false;
        return comps.every((c) => satisfiesComparator(v, c));
    });
}

export function semverCalc(text: string, opts: Opts): string {
    const versions = lines(text).map((l) => l.trim()).filter(Boolean);
    if (!versions.length) return "";
    const parsed = versions.map((s) => ({ s, v: parseVer(s) }));
    const range = (opts.range ?? "").trim();
    const out: string[] = [];
    const sorted = [...parsed].sort((a, b) => compareVersions(a.v, b.v) * (opts.order === "desc" ? -1 : 1));
    out.push(`Sorted (${opts.order === "desc" ? "newest" : "oldest"} first):`, ...sorted.map((p) => `  ${p.s}`));
    if (parsed.length === 2) {
        const c = compareVersions(parsed[0].v, parsed[1].v);
        out.push("", `${parsed[0].s} ${c < 0 ? "<" : c > 0 ? ">" : "="} ${parsed[1].s}`);
    }
    if (range) {
        const ok = parsed.filter((p) => satisfiesRange(p.s, range));
        out.push("", `Satisfy "${range}": ${ok.length ? ok.map((p) => p.s).join(", ") : "none"}`);
        const best = [...ok].sort((a, b) => compareVersions(b.v, a.v))[0];
        if (best) out.push(`Highest match: ${best.s}`);
    }
    return out.join("\n");
}

// ---------------------------------------------------------------- CSS specificity

export function cssSpecificity(text: string): string {
    const selectors = text.split(/,(?![^(]*\))|\n/).map((s) => s.trim()).filter(Boolean);
    const score = (sel: string): [number, number, number] => {
        let s = sel.replace(/"[^"]*"|'[^']*'/g, "");
        let a = 0, b = 0, c = 0;
        s = s.replace(/:(?:is|not|has)\(([^()]*(?:\([^()]*\))*[^()]*)\)/g, (_, inner: string) => {
            const best = inner.split(",").map((x) => score(x.trim())).sort((x, y) => y[0] - x[0] || y[1] - x[1] || y[2] - x[2])[0] ?? [0, 0, 0];
            a += best[0]; b += best[1]; c += best[2];
            return "";
        });
        s = s.replace(/:where\([^)]*\)/g, "");
        a += (s.match(/#[\w-]+/g) ?? []).length;
        b += (s.match(/\.[\w-]+|\[[^\]]*\]|:(?!:)[\w-]+(?:\([^)]*\))?/g) ?? []).length;
        c += (s.match(/::[\w-]+|(?:^|[\s>+~(])[a-zA-Z][\w-]*/g) ?? []).length;
        return [a, b, c];
    };
    const rows = selectors.map((sel) => ({ sel, s: score(sel) }));
    return rows
        .sort((x, y) => y.s[0] - x.s[0] || y.s[1] - x.s[1] || y.s[2] - x.s[2])
        .map(({ sel, s }) => `(${s.join(", ")})  ${sel}`)
        .join("\n");
}

// ---------------------------------------------------------------- IPv4 subnets

function ipToInt(ip: string): number {
    const parts = ip.split(".");
    if (parts.length !== 4 || parts.some((p) => !/^\d{1,3}$/.test(p) || Number(p) > 255)) throw new Error(`"${ip}" is not a valid IPv4 address.`);
    return parts.reduce((n, p) => n * 256 + Number(p), 0);
}

const intToIp = (n: number) => [24, 16, 8, 0].map((s) => Math.floor(n / 2 ** s) % 256).join(".");

function parseCidr(text: string): { ip: number; prefix: number } {
    const m = /^\s*([\d.]+)\s*(?:\/\s*(\d{1,2})|\s+([\d.]+))?\s*$/.exec(text);
    if (!m) throw new Error("Enter an IPv4 network like 192.168.1.0/24 or 10.0.0.1 255.255.255.0.");
    const ip = ipToInt(m[1]);
    let prefix = 32;
    if (m[2] !== undefined) prefix = Number(m[2]);
    else if (m[3]) {
        const mask = ipToInt(m[3]);
        const bits = mask.toString(2).padStart(32, "0");
        if (!/^1*0*$/.test(bits)) throw new Error("That subnet mask is not contiguous.");
        prefix = bits.indexOf("0") < 0 ? 32 : bits.indexOf("0");
    }
    if (prefix > 32) throw new Error("The prefix length must be from 0 to 32.");
    return { ip, prefix };
}

export function subnetInfo(text: string): StatRow[] {
    if (!text.trim()) return [];
    const { ip, prefix } = parseCidr(text);
    const size = 2 ** (32 - prefix);
    const network = Math.floor(ip / size) * size;
    const broadcast = network + size - 1;
    const mask = 2 ** 32 - size;
    const usable = prefix >= 31 ? size : size - 2;
    const first = prefix >= 31 ? network : network + 1;
    const last = prefix >= 31 ? broadcast : broadcast - 1;
    const o = Math.floor(network / 2 ** 24);
    const kind = o === 10 || (o === 172 && Math.floor(network / 2 ** 16) % 256 >= 16 && Math.floor(network / 2 ** 16) % 256 < 32) || (o === 192 && Math.floor(network / 2 ** 16) % 256 === 168) ? "Private (RFC 1918)" : o === 127 ? "Loopback" : o === 100 && Math.floor(network / 2 ** 16) % 256 >= 64 && Math.floor(network / 2 ** 16) % 256 < 128 ? "Carrier-grade NAT" : o >= 224 && o < 240 ? "Multicast" : o === 169 && Math.floor(network / 2 ** 16) % 256 === 254 ? "Link-local" : "Public";
    return [
        { label: "Network", value: `${intToIp(network)}/${prefix}`, primary: true },
        { label: "Usable hosts", value: usable.toLocaleString("en-US"), primary: true },
        { label: "Host range", value: `${intToIp(first)} – ${intToIp(last)}` },
        { label: "Broadcast", value: prefix >= 31 ? "none (/31 and /32)" : intToIp(broadcast) },
        { label: "Subnet mask", value: intToIp(mask) },
        { label: "Wildcard mask", value: intToIp(2 ** 32 - 1 - mask) },
        { label: "Total addresses", value: size.toLocaleString("en-US") },
        { label: "Address type", value: kind },
        { label: "Binary mask", value: mask.toString(2).padStart(32, "0").replace(/(.{8})(?=.)/g, "$1.") },
    ];
}

export function splitSubnet(text: string, opts: Opts): string {
    if (!text.trim()) return "";
    const { ip, prefix } = parseCidr(text);
    const next = Number(opts.prefix || prefix + 2);
    if (!Number.isInteger(next) || next < prefix || next > 32) throw new Error(`The new prefix must be from /${prefix} to /32.`);
    const count = 2 ** (next - prefix);
    if (count > 4096) throw new Error(`That makes ${count.toLocaleString("en-US")} subnets; choose a prefix that gives 4,096 or fewer.`);
    const size = 2 ** (32 - next);
    const base = Math.floor(ip / 2 ** (32 - prefix)) * 2 ** (32 - prefix);
    const out = [`${count} subnets of /${next} (${(next >= 31 ? size : size - 2).toLocaleString("en-US")} usable hosts each):`, ""];
    for (let i = 0; i < count; i++) {
        const net = base + i * size;
        out.push(`${`${intToIp(net)}/${next}`.padEnd(20)}${next >= 31 ? `${intToIp(net)} – ${intToIp(net + size - 1)}` : `${intToIp(net + 1)} – ${intToIp(net + size - 2)}`}`);
    }
    return out.join("\n");
}

// ---------------------------------------------------------------- Token estimate

export function estimateTokens(text: string): StatRow[] {
    const chars = [...text].length;
    const words = (text.match(/\S+/g) ?? []).length;
    const cjk = (text.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/gu) ?? []).length;
    const latinChars = chars - cjk;
    const estimate = Math.ceil(latinChars / 4 + cjk * 1.2);
    const byWords = Math.ceil(words * 1.33 + cjk * 0.9);
    const mid = Math.round((estimate + byWords) / 2);
    return [
        { label: "Estimated tokens", value: `≈ ${mid.toLocaleString("en-US")}`, primary: true },
        { label: "Range", value: `${Math.min(estimate, byWords).toLocaleString("en-US")} – ${Math.max(estimate, byWords).toLocaleString("en-US")}` },
        { label: "Characters", value: chars.toLocaleString("en-US") },
        { label: "Words", value: words.toLocaleString("en-US") },
        { label: "Share of a 128K context", value: `${((mid / 128000) * 100).toFixed(2)}%` },
        { label: "Share of a 200K context", value: `${((mid / 200000) * 100).toFixed(2)}%` },
    ];
}

// ---------------------------------------------------------------- docker run to compose

function shellSplit(cmd: string): string[] {
    const out: string[] = [];
    let cur = "";
    let quote = "";
    let any = false;
    for (let i = 0; i < cmd.length; i++) {
        const ch = cmd[i];
        if (quote) {
            if (ch === quote) quote = "";
            else if (ch === "\\" && quote === '"' && i + 1 < cmd.length) cur += cmd[++i];
            else cur += ch;
        } else if (ch === "'" || ch === '"') {
            quote = ch;
            any = true;
        } else if (ch === "\\" && cmd[i + 1] === "\n") i++;
        else if (ch === "\\" && i + 1 < cmd.length) cur += cmd[++i];
        else if (/\s/.test(ch)) {
            if (cur || any) out.push(cur);
            cur = "";
            any = false;
        } else cur += ch;
    }
    if (quote) throw new Error("The command has an unclosed quote.");
    if (cur || any) out.push(cur);
    return out;
}

const yq = (s: string) => (/^[\w./:@-]+$/.test(s) && !/^(true|false|yes|no|null|\d+)$/i.test(s) ? s : JSON.stringify(s));

export function dockerRunToCompose(text: string): string {
    const args = shellSplit(text.trim().replace(/\\\r?\n/g, " "));
    if (!args.length) return "";
    let i = 0;
    if (args[i] === "sudo") i++;
    if (args[i] === "docker") i++;
    if (args[i] === "container") i++;
    if (args[i] !== "run") throw new Error("Paste a command that starts with docker run.");
    i++;
    const svc: Record<string, string[] | string> = {};
    const list = (k: string, v: string) => ((svc[k] as string[] | undefined) ?? (svc[k] = [] as string[]) as string[]).push(v);
    const valueFlags: Record<string, (v: string) => void> = {
        "-p": (v) => list("ports", v), "--publish": (v) => list("ports", v), "-v": (v) => list("volumes", v), "--volume": (v) => list("volumes", v),
        "-e": (v) => list("environment", v), "--env": (v) => list("environment", v), "--env-file": (v) => list("env_file", v),
        "--name": (v) => (svc.container_name = v), "--restart": (v) => (svc.restart = v), "--network": (v) => list("networks", v), "--net": (v) => list("networks", v),
        "-w": (v) => (svc.working_dir = v), "--workdir": (v) => (svc.working_dir = v), "-u": (v) => (svc.user = v), "--user": (v) => (svc.user = v),
        "--hostname": (v) => (svc.hostname = v), "-h": (v) => (svc.hostname = v), "--entrypoint": (v) => (svc.entrypoint = v), "-l": (v) => list("labels", v), "--label": (v) => list("labels", v),
        "--add-host": (v) => list("extra_hosts", v), "--cap-add": (v) => list("cap_add", v), "--cap-drop": (v) => list("cap_drop", v), "--device": (v) => list("devices", v),
        "--dns": (v) => list("dns", v), "--memory": (v) => (svc.mem_limit = v), "-m": (v) => (svc.mem_limit = v), "--cpus": (v) => (svc.cpus = v), "--shm-size": (v) => (svc.shm_size = v),
        "--platform": (v) => (svc.platform = v), "--pull": (v) => (svc.pull_policy = v), "--log-driver": (v) => (svc.logging = v), "--mount": (v) => list("volumes", v),
    };
    const boolFlags: Record<string, () => void> = { "-d": () => {}, "--detach": () => {}, "--rm": () => {}, "-it": () => ((svc.stdin_open = "true"), (svc.tty = "true")), "-i": () => (svc.stdin_open = "true"), "-t": () => (svc.tty = "true"), "--privileged": () => (svc.privileged = "true"), "--init": () => (svc.init = "true"), "--read-only": () => (svc.read_only = "true") };
    const skipped: string[] = [];
    for (; i < args.length; i++) {
        const a = args[i];
        if (!a.startsWith("-")) break;
        const [flag, inline] = a.includes("=") && a.startsWith("--") ? [a.slice(0, a.indexOf("=")), a.slice(a.indexOf("=") + 1)] : [a, undefined];
        if (valueFlags[flag]) valueFlags[flag](inline ?? args[++i] ?? "");
        else if (boolFlags[flag]) boolFlags[flag]();
        else if (/^-[ditr]+$/.test(flag)) [...flag.slice(1)].forEach((f) => boolFlags[`-${f}`]?.());
        else skipped.push(a);
    }
    const image = args[i];
    if (!image) throw new Error("No image name found after the options.");
    const command = args.slice(i + 1);
    const name = (typeof svc.container_name === "string" ? svc.container_name : image.split("/").pop()!.split(":")[0]).replace(/[^\w.-]/g, "_");
    const out = ["services:", `  ${name}:`, `    image: ${yq(image)}`];
    const order = ["container_name", "hostname", "platform", "restart", "user", "working_dir", "entrypoint", "privileged", "init", "read_only", "stdin_open", "tty", "mem_limit", "cpus", "shm_size", "pull_policy", "ports", "volumes", "environment", "env_file", "networks", "labels", "extra_hosts", "cap_add", "cap_drop", "devices", "dns"];
    for (const key of order) {
        const v = svc[key];
        if (v === undefined) continue;
        if (Array.isArray(v)) out.push(`    ${key}:`, ...v.map((x) => `      - ${yq(x)}`));
        else if (key === "logging") continue;
        else out.push(`    ${key}: ${v === "true" ? "true" : yq(v)}`);
    }
    if (svc.logging) out.push("    logging:", `      driver: ${yq(svc.logging as string)}`);
    if (command.length) out.push(`    command: ${JSON.stringify(command)}`);
    const nets = (svc.networks as string[] | undefined)?.filter((n) => !["host", "bridge", "none"].includes(n));
    if (nets?.length) out.push("", "networks:", ...nets.map((n) => `  ${n}:\n    external: true`));
    if (skipped.length) out.push("", `# Not converted: ${skipped.join(" ")}`);
    return out.join("\n");
}

// ---------------------------------------------------------------- HTTP snippets

export interface HttpRequestSpec {
    method: string;
    url: string;
    headers: [string, string][];
    body: string;
}

export function parseHttpFields(fields: Record<string, string>): HttpRequestSpec {
    const url = (fields.url ?? "").trim();
    if (!url) throw new Error("Enter a URL.");
    try {
        new URL(url);
    } catch {
        throw new Error("The URL is not valid. Include the scheme, e.g. https://api.example.com/items.");
    }
    const headers = (fields.headers ?? "")
        .split(/\r?\n|;(?=\s*[\w-]+\s*:)/)
        .map((h) => h.trim())
        .filter(Boolean)
        .map((h) => {
            const idx = h.indexOf(":");
            if (idx <= 0) throw new Error(`Header "${h}" must look like Name: value.`);
            return [h.slice(0, idx).trim(), h.slice(idx + 1).trim()] as [string, string];
        });
    const body = fields.body ?? "";
    if (body.trim() && !headers.some(([k]) => k.toLowerCase() === "content-type")) {
        try {
            JSON.parse(body);
            headers.push(["Content-Type", "application/json"]);
        } catch {
            /* plain body */
        }
    }
    return { method: (fields.method || "GET").toUpperCase(), url, headers, body };
}

const shq = (s: string) => `'${s.replace(/'/g, `'\\''`)}'`;

export function curlCommand(fields: Record<string, string>): string {
    const r = parseHttpFields(fields);
    const parts = ["curl"];
    if (r.method !== "GET" || r.body) parts.push(`-X ${r.method}`);
    parts.push(shq(r.url));
    for (const [k, v] of r.headers) parts.push(`-H ${shq(`${k}: ${v}`)}`);
    if (r.body) parts.push(`--data-raw ${shq(r.body)}`);
    return parts.join(" \\\n  ");
}

export function httpieCommand(fields: Record<string, string>): string {
    const r = parseHttpFields(fields);
    const parts = ["http", r.method, shq(r.url)];
    for (const [k, v] of r.headers) parts.push(shq(`${k}:${v}`));
    const cmd = parts.join(" ");
    return r.body ? `${cmd} <<< ${shq(r.body)}` : cmd;
}

export function axiosSnippet(fields: Record<string, string>): string {
    const r = parseHttpFields(fields);
    let data = "";
    if (r.body) {
        try {
            data = `\n    data: ${JSON.stringify(JSON.parse(r.body), null, 4).replace(/\n/g, "\n    ")},`;
        } catch {
            data = `\n    data: ${JSON.stringify(r.body)},`;
        }
    }
    const headers = r.headers.length ? `\n    headers: {\n${r.headers.map(([k, v]) => `        ${JSON.stringify(k)}: ${JSON.stringify(v)},`).join("\n")}\n    },` : "";
    return `import axios from "axios";

const response = await axios({
    method: ${JSON.stringify(r.method.toLowerCase())},
    url: ${JSON.stringify(r.url)},${headers}${data}
});

console.log(response.status, response.data);`;
}

// ---------------------------------------------------------------- HTML table / formatters

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function htmlTable(text: string, opts: Opts): string {
    if (!text.trim()) return "";
    const first = text.split(/\r?\n/, 1)[0];
    const delim = first.includes("\t") ? "\t" : first.includes(";") && !first.includes(",") ? ";" : ",";
    const rows = parseCsv(text.trim(), delim).filter((r) => r.some((c) => c.trim()));
    const header = opts.header !== "false";
    const cls = (opts.className ?? "").trim();
    const out = [`<table${cls ? ` class="${esc(cls)}"` : ""}>`];
    if (opts.caption?.trim()) out.push(`  <caption>${esc(opts.caption.trim())}</caption>`);
    if (header && rows.length) out.push("  <thead>", `    <tr>${rows[0].map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr>`, "  </thead>");
    out.push("  <tbody>", ...rows.slice(header ? 1 : 0).map((r) => `    <tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`), "  </tbody>", "</table>");
    return out.join("\n");
}

export function formatCss(text: string, opts: Opts): string {
    const indent = opts.indent === "tab" ? "\t" : " ".repeat(Number(opts.indent || 4));
    let out = "";
    let depth = 0;
    let quote = "";
    let buf = "";
    const src = text.replace(/\/\*[\s\S]*?\*\//g, (c) => (opts.comments === "false" ? "" : c));
    const flush = () => {
        const t = buf.trim().replace(/\s+/g, " ");
        buf = "";
        return t;
    };
    for (let i = 0; i < src.length; i++) {
        const ch = src[i];
        if (quote) {
            buf += ch;
            if (ch === "\\") buf += src[++i] ?? "";
            else if (ch === quote) quote = "";
            continue;
        }
        if (ch === '"' || ch === "'") {
            quote = ch;
            buf += ch;
        } else if (ch === "{") {
            out += `${indent.repeat(depth)}${flush().replace(/\s*,\s*/g, ",\n" + indent.repeat(depth))} {\n`;
            depth++;
        } else if (ch === "}") {
            const t = flush();
            if (t) out += `${indent.repeat(depth)}${t.replace(/\s*:\s*/, ": ")};\n`;
            depth = Math.max(0, depth - 1);
            out += `${indent.repeat(depth)}}\n${depth === 0 ? "\n" : ""}`;
        } else if (ch === ";") {
            const t = flush();
            if (t) out += `${indent.repeat(depth)}${depth > 0 ? t.replace(/^([\w-]+)\s*:\s*/, "$1: ") : t};\n`;
        } else buf += ch;
    }
    if (quote) throw new Error("The CSS has an unclosed string.");
    if (depth) throw new Error("The CSS has an unclosed { block.");
    const rest = flush();
    return (out + rest).trim();
}

const SQL_BREAK = ["SELECT", "FROM", "WHERE", "GROUP BY", "ORDER BY", "HAVING", "LIMIT", "OFFSET", "UNION ALL", "UNION", "INSERT INTO", "VALUES", "UPDATE", "SET", "DELETE FROM", "RETURNING", "WITH", "LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "FULL JOIN", "CROSS JOIN", "JOIN", "ON DUPLICATE KEY UPDATE"];
const SQL_KEYWORDS = ["SELECT", "FROM", "WHERE", "AND", "OR", "NOT", "IN", "IS", "NULL", "AS", "ON", "JOIN", "LEFT", "RIGHT", "INNER", "OUTER", "FULL", "CROSS", "GROUP", "BY", "ORDER", "HAVING", "LIMIT", "OFFSET", "UNION", "ALL", "DISTINCT", "INSERT", "INTO", "VALUES", "UPDATE", "SET", "DELETE", "CREATE", "TABLE", "ALTER", "DROP", "INDEX", "PRIMARY", "KEY", "FOREIGN", "REFERENCES", "CASE", "WHEN", "THEN", "ELSE", "END", "LIKE", "BETWEEN", "EXISTS", "ASC", "DESC", "WITH", "RETURNING", "DEFAULT", "COUNT", "SUM", "AVG", "MIN", "MAX", "COALESCE", "CAST"];

export function formatSql(text: string, opts: Opts): string {
    if (!text.trim()) return "";
    const upper = opts.case !== "lower" && opts.case !== "keep";
    const indent = " ".repeat(Number(opts.indent || 4));
    const strings: string[] = [];
    let sql = text.replace(/'(?:[^']|'')*'|"(?:[^"]|"")*"|`[^`]*`/g, (m) => {
        strings.push(m);
        return `\u0001${strings.length - 1}\u0001`;
    });
    sql = sql.replace(/--[^\n]*/g, (m) => `${m}\n`).replace(/\s+/g, " ").trim();
    if (opts.case !== "keep") sql = sql.replace(new RegExp(`\\b(${SQL_KEYWORDS.join("|")})\\b`, "gi"), (k) => (upper ? k.toUpperCase() : k.toLowerCase()));
    const breakRe = new RegExp(`\\s*\\b(${SQL_BREAK.map((k) => k.replace(/ /g, "\\s+")).join("|")})\\b\\s*`, "gi");
    sql = sql.replace(breakRe, (m, k: string) => `\n${k.replace(/\s+/g, " ")}\n${indent}`);
    sql = sql.replace(/\s*\b(AND|OR)\b\s+/gi, (m, k: string) => `\n${indent}${k} `).replace(/,\s*/g, `,\n${indent}`).replace(/\s*;\s*/g, ";\n\n");
    const out = sql
        .split("\n")
        .map((l) => l.replace(/\s+$/, ""))
        .filter((l, i, arr) => l.trim() !== "" || (arr[i - 1] ?? "").trim().endsWith(";"))
        .join("\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
    return out.replace(/\u0001(\d+)\u0001/g, (_, i: string) => strings[Number(i)]);
}

// ---------------------------------------------------------------- Redirect rules

export function redirectRules(text: string, opts: Opts): string {
    const code = opts.code || "301";
    const rules = lines(text)
        .map((l) => l.trim())
        .filter((l) => l && !l.startsWith("#"))
        .map((l, i) => {
            const parts = l.split(/\s*(?:->|=>|,|\t|\s)\s*/).filter(Boolean);
            if (parts.length < 2) throw new Error(`Line ${i + 1} needs a source and a destination, e.g. /old-page /new-page.`);
            return { from: parts[0], to: parts[1] };
        });
    if (!rules.length) return "";
    const format = opts.format || "nginx";
    if (format === "apache") return rules.map((r) => `Redirect ${code} ${r.from} ${r.to}`).join("\n");
    if (format === "netlify") return rules.map((r) => `${r.from}  ${r.to}  ${code}`).join("\n");
    if (format === "vercel") return JSON.stringify({ redirects: rules.map((r) => ({ source: r.from, destination: r.to, permanent: code === "301" || code === "308" })) }, null, 2);
    if (format === "cloudflare") return rules.map((r) => `${r.from} ${r.to} ${code}`).join("\n");
    if (format === "next") return `async redirects() {\n    return ${JSON.stringify(rules.map((r) => ({ source: r.from, destination: r.to, permanent: code === "301" || code === "308" })), null, 4).replace(/\n/g, "\n    ")};\n}`;
    return rules.map((r) => `location = ${r.from} {\n    return ${code} ${r.to};\n}`).join("\n\n");
}

// ---------------------------------------------------------------- Form-based builders

export function conventionalCommit(fields: Record<string, string>): string {
    const type = (fields.type || "feat").trim();
    const description = (fields.description ?? "").trim();
    if (!/^[a-z]+$/.test(type)) throw new Error("Type must be a lowercase word such as feat, fix or docs.");
    if (!description) throw new Error("Enter a short description.");
    const scope = (fields.scope ?? "").trim();
    if (scope && !/^[\w./-]+$/.test(scope)) throw new Error("Scope can contain letters, digits, ., / and - only.");
    const breaking = fields.breaking === "yes";
    let header = `${type}${scope ? `(${scope})` : ""}${breaking ? "!" : ""}: ${description.replace(/\.$/, "")}`;
    if (fields.lower !== "no") header = header.replace(/: (\p{Lu})(?=\p{Ll})/u, (m, c: string) => `: ${c.toLowerCase()}`);
    const out = [header];
    const body = (fields.body ?? "").trim();
    if (body) out.push("", body);
    const footers: string[] = [];
    if (breaking && (fields.breakingNote ?? "").trim()) footers.push(`BREAKING CHANGE: ${fields.breakingNote.trim()}`);
    const issues = (fields.issues ?? "").split(/[,\s]+/).filter(Boolean);
    if (issues.length) footers.push(`Closes ${issues.map((n) => (n.startsWith("#") ? n : `#${n}`)).join(", ")}`);
    if (footers.length) out.push("", ...footers);
    if (header.length > 72) out.push("", `# Note: the header is ${header.length} characters; 72 or fewer is recommended.`);
    return out.join("\n");
}

export function utmLink(fields: Record<string, string>): string {
    const base = (fields.url ?? "").trim();
    let url: URL;
    try {
        url = new URL(base);
    } catch {
        throw new Error("Enter the full landing page URL, including https://.");
    }
    const keys: [string, string][] = [["source", "utm_source"], ["medium", "utm_medium"], ["campaign", "utm_campaign"], ["term", "utm_term"], ["content", "utm_content"], ["id", "utm_id"]];
    for (const [field] of keys.slice(0, 3)) if (!(fields[field] ?? "").trim()) throw new Error(`utm_${field} is required.`);
    for (const [field, param] of keys) {
        const value = (fields[field] ?? "").trim();
        if (value) url.searchParams.set(param, fields.lowercase === "no" ? value : value.toLowerCase().replace(/\s+/g, "_"));
    }
    return url.toString();
}

export function readme(fields: Record<string, string>): string {
    const name = (fields.name ?? "").trim();
    if (!name) throw new Error("Enter a project name.");
    const s = (k: string) => (fields[k] ?? "").trim();
    const repo = s("repo");
    const license = s("license") || "MIT";
    const out = [`# ${name}`, ""];
    if (repo && /^[\w.-]+\/[\w.-]+$/.test(repo)) out.push(`![License](https://img.shields.io/github/license/${repo}) ![Stars](https://img.shields.io/github/stars/${repo})`, "");
    if (s("description")) out.push(s("description"), "");
    const features = s("features").split(/\r?\n|;/).map((f) => f.trim()).filter(Boolean);
    if (features.length) out.push("## Features", "", ...features.map((f) => `- ${f}`), "");
    out.push("## Installation", "", "```bash", s("install") || (repo ? `git clone https://github.com/${repo}.git\ncd ${repo.split("/")[1]}\nnpm install` : "npm install"), "```", "");
    out.push("## Usage", "", "```bash", s("usage") || "npm start", "```", "");
    out.push("## Contributing", "", "Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.", "");
    out.push("## License", "", `${license}${s("author") ? ` © ${s("author")}` : ""}`);
    return out.join("\n");
}
