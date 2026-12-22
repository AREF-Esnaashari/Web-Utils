/**
 * DOM-free helpers for assorted tools: screen resolution, matrices, printable
 * calendars, cash-flow forecasts, business model canvases, email signatures,
 * CSV splitting, YAML/JSON conversion (js-yaml is loaded on demand) and a
 * calculator with variables.
 */
import { parseCsv, stringifyCsv } from "@/lib/csv";
import type { CalcResult, CalcRow } from "@/lib/finance-calc";
import { evaluateExpression } from "@/lib/misc-calc";
import type { StatRow } from "@/lib/text-stats";

type Fields = Record<string, string>;

function num(fields: Fields, key: string, label: string, min = -Infinity, max = Infinity): number {
    const raw = (fields[key] ?? "").replace(/[\s,]/g, "");
    const v = Number(raw);
    if (raw === "" || !Number.isFinite(v)) throw new Error(`${label} must be a number.`);
    if (v < min || v > max) throw new Error(`${label} must be from ${min} to ${max}.`);
    return v;
}

function run(fn: () => CalcRow[] | { rows: CalcRow[]; note?: string }): CalcResult {
    try {
        const out = fn();
        return Array.isArray(out) ? { ok: true, rows: out } : { ok: true, ...out };
    } catch (error) {
        if (error instanceof Error && !(error instanceof TypeError)) return { ok: false, error: error.message };
        throw error;
    }
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

// ---------------------------------------------------------------- Resolution

const NAMED: [number, number, string][] = [[640, 480, "VGA"], [1280, 720, "HD (720p)"], [1366, 768, "WXGA"], [1600, 900, "HD+"], [1920, 1080, "Full HD (1080p)"], [2560, 1080, "UW-FHD"], [2560, 1440, "QHD (1440p)"], [3440, 1440, "UWQHD"], [3840, 2160, "4K UHD"], [4096, 2160, "DCI 4K"], [5120, 2880, "5K"], [7680, 4320, "8K UHD"]];

export function resolution(fields: Fields): CalcResult {
    return run(() => {
        const w = num(fields, "width", "Width", 1, 100000);
        const h = num(fields, "height", "Height", 1, 100000);
        const diag = (fields.diagonal ?? "").trim() ? num(fields, "diagonal", "Screen size (inches)", 1, 1000) : null;
        const g = gcd(Math.round(w), Math.round(h));
        const named = NAMED.find(([a, b]) => a === w && b === h)?.[2];
        const rows: CalcRow[] = [
            { label: "Aspect ratio", value: `${Math.round(w) / g}:${Math.round(h) / g} (${(w / h).toFixed(3)})`, primary: true },
            { label: "Total pixels", value: `${(w * h).toLocaleString("en-US")} (${(w * h / 1e6).toFixed(2)} MP)`, primary: true },
            { label: "Name", value: named ?? "custom" },
            { label: "Half size", value: `${Math.round(w / 2)} × ${Math.round(h / 2)}` },
            { label: "Double size", value: `${w * 2} × ${h * 2}` },
        ];
        if (diag) {
            const ppi = Math.hypot(w, h) / diag;
            rows.push({ label: "Pixel density", value: `${ppi.toFixed(1)} PPI`, primary: true }, { label: "Dot pitch", value: `${(25.4 / ppi).toFixed(4)} mm` }, { label: "Physical size", value: `${((diag * w) / Math.hypot(w, h)).toFixed(2)} × ${((diag * h) / Math.hypot(w, h)).toFixed(2)} in` });
        }
        return rows;
    });
}

// ---------------------------------------------------------------- Matrices

export function parseMatrix(text: string, label: string): number[][] {
    const rows = text.trim().split(/\r?\n|;/).map((r) => r.trim()).filter(Boolean).map((r) => r.replace(/[[\]]/g, "").split(/[\s,]+/).filter(Boolean).map((v) => {
        const n = Number(v);
        if (!Number.isFinite(n)) throw new Error(`${label}: "${v}" is not a number.`);
        return n;
    }));
    if (!rows.length) throw new Error(`${label} is empty.`);
    if (rows.some((r) => r.length !== rows[0].length)) throw new Error(`${label}: every row needs the same number of values.`);
    if (rows.length > 20 || rows[0].length > 20) throw new Error(`${label}: use matrices up to 20 × 20.`);
    return rows;
}

const fmtM = (m: number[][]) => {
    const cells = m.map((r) => r.map((v) => String(Math.abs(v) < 1e-12 ? 0 : Number(v.toFixed(6)))));
    const w = Math.max(...cells.flat().map((c) => c.length));
    return cells.map((r) => `[ ${r.map((c) => c.padStart(w)).join("  ")} ]`).join("\n");
};

export function determinant(m: number[][]): number {
    const n = m.length;
    const a = m.map((r) => [...r]);
    let det = 1;
    for (let c = 0; c < n; c++) {
        let p = c;
        for (let r = c + 1; r < n; r++) if (Math.abs(a[r][c]) > Math.abs(a[p][c])) p = r;
        if (Math.abs(a[p][c]) < 1e-12) return 0;
        if (p !== c) {
            [a[p], a[c]] = [a[c], a[p]];
            det = -det;
        }
        det *= a[c][c];
        for (let r = c + 1; r < n; r++) {
            const f = a[r][c] / a[c][c];
            for (let k = c; k < n; k++) a[r][k] -= f * a[c][k];
        }
    }
    return det;
}

export function inverse(m: number[][]): number[][] {
    const n = m.length;
    const a = m.map((r, i) => [...r, ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))]);
    for (let c = 0; c < n; c++) {
        let p = c;
        for (let r = c + 1; r < n; r++) if (Math.abs(a[r][c]) > Math.abs(a[p][c])) p = r;
        if (Math.abs(a[p][c]) < 1e-12) throw new Error("Matrix A is singular (determinant 0), so it has no inverse.");
        [a[p], a[c]] = [a[c], a[p]];
        const d = a[c][c];
        for (let k = 0; k < 2 * n; k++) a[c][k] /= d;
        for (let r = 0; r < n; r++) {
            if (r === c) continue;
            const f = a[r][c];
            for (let k = 0; k < 2 * n; k++) a[r][k] -= f * a[c][k];
        }
    }
    return a.map((r) => r.slice(n));
}

export function matrixCalc(aText: string, bText: string, opts: Fields): string {
    if (!aText.trim()) return "";
    const op = opts.op || "multiply";
    const A = parseMatrix(aText, "Matrix A");
    const square = () => {
        if (A.length !== A[0].length) throw new Error("Matrix A must be square for this operation.");
    };
    if (op === "transpose") return `Aᵀ =\n${fmtM(A[0].map((_, j) => A.map((r) => r[j])))}`;
    if (op === "determinant") {
        square();
        return `det(A) = ${Number(determinant(A).toFixed(10))}`;
    }
    if (op === "inverse") {
        square();
        return `A⁻¹ =\n${fmtM(inverse(A))}`;
    }
    if (op === "scalar") {
        const k = Number((opts.scalar ?? "").trim());
        if (!Number.isFinite(k)) throw new Error("Enter a number to multiply by.");
        return `${k} × A =\n${fmtM(A.map((r) => r.map((v) => v * k)))}`;
    }
    if (!bText.trim()) return "";
    const B = parseMatrix(bText, "Matrix B");
    if (op === "add" || op === "subtract") {
        if (A.length !== B.length || A[0].length !== B[0].length) throw new Error(`A is ${A.length}×${A[0].length} and B is ${B.length}×${B[0].length}; they must be the same size.`);
        return `A ${op === "add" ? "+" : "−"} B =\n${fmtM(A.map((r, i) => r.map((v, j) => (op === "add" ? v + B[i][j] : v - B[i][j]))))}`;
    }
    if (A[0].length !== B.length) throw new Error(`A has ${A[0].length} columns but B has ${B.length} rows; they must match to multiply.`);
    return `A × B =\n${fmtM(A.map((r) => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0))))}`;
}

// ---------------------------------------------------------------- Printable calendar

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function monthGrid(year: number, month: number, mondayFirst: boolean): (number | null)[][] {
    const first = new Date(Date.UTC(year, month, 1)).getUTCDay();
    const offset = mondayFirst ? (first + 6) % 7 : first;
    const days = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    const cells: (number | null)[] = [...Array(offset).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
    while (cells.length % 7) cells.push(null);
    return Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7));
}

export function printableCalendar(fields: Fields): string {
    const year = num(fields, "year", "Year", 1, 9999);
    const monthChoice = fields.month || "all";
    const mondayFirst = fields.start === "monday";
    const months = monthChoice === "all" ? [...Array(12).keys()] : [Number(monthChoice) - 1];
    if (months.some((m) => !(m >= 0 && m < 12))) throw new Error("Choose a month.");
    const head = mondayFirst ? ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] : ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    return months
        .map((m) => {
            const title = `${MONTHS[m]} ${year}`;
            const rows = monthGrid(year, m, mondayFirst).map((w) => w.map((d) => (d === null ? "  " : String(d).padStart(2))).join(" "));
            return [title.padStart(Math.floor((20 + title.length) / 2)), head.join(" "), ...rows].join("\n");
        })
        .join("\n\n");
}

// ---------------------------------------------------------------- Cash flow

export function cashFlowForecast(fields: Fields): string {
    const start = num(fields, "start", "Starting cash");
    const income = num(fields, "income", "Monthly income", 0);
    const expenses = num(fields, "expenses", "Monthly expenses", 0);
    const growth = num(fields, "growth", "Income growth per month (%)", -100, 1000) / 100;
    const costGrowth = num(fields, "costGrowth", "Expense growth per month (%)", -100, 1000) / 100;
    const months = num(fields, "months", "Months", 1, 120);
    const money = (v: number) => v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const lines = ["Month   Income        Expenses      Net           Balance", "-".repeat(62)];
    let balance = start;
    let runwayMonth: number | null = null;
    for (let m = 1; m <= months; m++) {
        const inc = income * (1 + growth) ** (m - 1);
        const exp = expenses * (1 + costGrowth) ** (m - 1);
        balance += inc - exp;
        if (balance < 0 && runwayMonth === null) runwayMonth = m;
        lines.push(`${String(m).padEnd(8)}${money(inc).padEnd(14)}${money(exp).padEnd(14)}${money(inc - exp).padEnd(14)}${money(balance)}`);
    }
    lines.push("", `Ending balance after ${months} months: ${money(balance)}`);
    lines.push(runwayMonth ? `⚠ Cash runs out in month ${runwayMonth}.` : "Cash stays positive for the whole forecast.");
    return lines.join("\n");
}

// ---------------------------------------------------------------- Business model canvas

const CANVAS: [string, string][] = [["partners", "Key Partners"], ["activities", "Key Activities"], ["resources", "Key Resources"], ["value", "Value Propositions"], ["relationships", "Customer Relationships"], ["channels", "Channels"], ["segments", "Customer Segments"], ["costs", "Cost Structure"], ["revenue", "Revenue Streams"]];

export function businessModelCanvas(fields: Fields): string {
    const filled = CANVAS.filter(([k]) => (fields[k] ?? "").trim());
    if (!filled.length) throw new Error("Fill in at least one block of the canvas (separate items with ;).");
    const title = (fields.title ?? "").trim() || "Business Model Canvas";
    const out = [`# ${title}`, ""];
    for (const [k, label] of CANVAS) {
        const items = (fields[k] ?? "").split(/;|\n/).map((s) => s.trim()).filter(Boolean);
        out.push(`## ${label}`, ...(items.length ? items.map((i) => `- ${i}`) : ["- _to be defined_"]), "");
    }
    const missing = CANVAS.filter(([k]) => !(fields[k] ?? "").trim()).map(([, l]) => l);
    if (missing.length) out.push(`_Still empty: ${missing.join(", ")}._`);
    return out.join("\n").trim();
}

// ---------------------------------------------------------------- Email signature

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function emailSignature(fields: Fields): string {
    const name = (fields.name ?? "").trim();
    if (!name) throw new Error("Enter your name.");
    const accent = /^#[0-9a-f]{6}$/i.test((fields.color ?? "").trim()) ? fields.color.trim() : "#2563eb";
    const email = (fields.email ?? "").trim();
    if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error("The email address does not look valid.");
    const site = (fields.website ?? "").trim();
    const siteUrl = site && !/^https?:\/\//i.test(site) ? `https://${site}` : site;
    const rows = [
        `<tr><td style="font-size:16px;font-weight:bold;color:#111827;">${esc(name)}</td></tr>`,
        fields.title?.trim() || fields.company?.trim() ? `<tr><td style="font-size:13px;color:#4b5563;">${esc([fields.title?.trim(), fields.company?.trim()].filter(Boolean).join(" · "))}</td></tr>` : "",
        `<tr><td style="padding-top:6px;border-top:2px solid ${accent};font-size:13px;color:#374151;">${[
            fields.phone?.trim() ? `<a href="tel:${esc(fields.phone.replace(/[^\d+]/g, ""))}" style="color:#374151;text-decoration:none;">${esc(fields.phone.trim())}</a>` : "",
            email ? `<a href="mailto:${esc(email)}" style="color:${accent};text-decoration:none;">${esc(email)}</a>` : "",
            siteUrl ? `<a href="${esc(siteUrl)}" style="color:${accent};text-decoration:none;">${esc(site.replace(/^https?:\/\//i, ""))}</a>` : "",
        ].filter(Boolean).join(" &nbsp;|&nbsp; ")}</td></tr>`,
        fields.tagline?.trim() ? `<tr><td style="padding-top:6px;font-size:12px;font-style:italic;color:#6b7280;">${esc(fields.tagline.trim())}</td></tr>` : "",
    ].filter(Boolean);
    return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,Helvetica,sans-serif;line-height:1.5;">\n${rows.join("\n")}\n</table>\n\n<!-- Paste into your email client's HTML signature setting. Inline styles keep it consistent across Gmail, Outlook and Apple Mail. -->`;
}

// ---------------------------------------------------------------- CSV splitter

export function splitCsv(text: string, opts: Fields): string {
    if (!text.trim()) return "";
    const rows = parseCsv(text.trim().replace(/\r\n?/g, "\n"));
    const [header, ...body] = rows;
    if (!body.length) throw new Error("Paste CSV with a header row and data rows.");
    const by = opts.by === "parts" ? "parts" : "rows";
    const n = Number((opts.n ?? "").trim() || 100);
    if (!Number.isInteger(n) || n < 1) throw new Error("Enter a whole number of 1 or more.");
    const size = by === "parts" ? Math.ceil(body.length / n) : n;
    const chunks: string[][][] = [];
    for (let i = 0; i < body.length; i += size) chunks.push(body.slice(i, i + size));
    if (chunks.length > 500) throw new Error(`That makes ${chunks.length} files; use larger chunks (500 at most).`);
    const keepHeader = opts.header !== "false";
    return chunks.map((c, i) => `# part-${String(i + 1).padStart(String(chunks.length).length, "0")}.csv (${c.length} rows)\n${stringifyCsv(keepHeader ? [header, ...c] : c)}`).join("\n\n");
}

// ---------------------------------------------------------------- YAML

export async function yamlJsonConvert(fields: Fields): Promise<string> {
    const text = fields.text ?? "";
    if (!text.trim()) throw new Error("Paste YAML or JSON.");
    const yaml = await import("js-yaml");
    if (fields.direction === "json-to-yaml") {
        let data: unknown;
        try {
            data = JSON.parse(text);
        } catch (e) {
            throw new Error(`Invalid JSON: ${(e as Error).message}`);
        }
        return yaml.dump(data, { indent: Number(fields.indent || 2), lineWidth: -1, noRefs: true });
    }
    try {
        const docs = yaml.loadAll(text, undefined, { schema: yaml.JSON_SCHEMA });
        return docs.length === 1 ? JSON.stringify(docs[0], null, Number(fields.indent || 2)) : JSON.stringify(docs, null, Number(fields.indent || 2));
    } catch (e) {
        throw new Error(`Invalid YAML: ${(e as Error).message.split("\n")[0]}`);
    }
}

// ---------------------------------------------------------------- Calculator with variables

export function calculateWithVariables(text: string, values: Record<string, string>): StatRow[] {
    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
    if (!lines.length) return [];
    const vars: Record<string, number> = {};
    let ans = 0;
    return lines.slice(0, 300).map((line, idx) => {
        try {
            const assign = /^([a-z_][a-z0-9_]*)\s*=(?!=)\s*(.+)$/i.exec(line);
            const expr = (assign ? assign[2] : line).replace(/\b([a-z_][a-z0-9_]*)\b/gi, (m) => (m.toLowerCase() in vars && !/^(pi|e|tau|phi|ans)$/i.test(m) ? `(${vars[m.toLowerCase()]})` : m));
            ans = evaluateExpression(expr, { degrees: values.angle === "deg", scientific: true, ans });
            if (assign) {
                if (/^(pi|e|tau|phi|ans|sin|cos|tan|log|ln|sqrt)$/i.test(assign[1])) throw new Error(`"${assign[1]}" is a reserved name.`);
                vars[assign[1].toLowerCase()] = ans;
            }
            const shown = Math.abs(ans) >= 1e15 || (Math.abs(ans) < 1e-9 && ans !== 0) ? ans.toExponential(10) : String(Number(ans.toPrecision(15)));
            return { label: line, value: `${assign ? `${assign[1]} = ` : "= "}${shown}`, primary: idx === lines.length - 1 };
        } catch (error) {
            return { label: line, value: `Error: ${(error as Error).message}` };
        }
    });
}
