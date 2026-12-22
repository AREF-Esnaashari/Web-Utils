/**
 * DOM-free comparison and merge helpers for two-input tools: line and word
 * diffs (Myers/LCS), structural JSON diffs, keyed CSV diffs, CSV joins and
 * mail merge. Inputs are never sent anywhere.
 */
import { parseCsv, stringifyCsv } from "@/lib/csv";

type Opts = Record<string, string>;

export type DiffOp = { type: "same" | "add" | "del"; text: string };

/** Longest-common-subsequence diff of two token arrays. */
export function diffTokens(a: string[], b: string[], eq: (x: string, y: string) => boolean = (x, y) => x === y): DiffOp[] {
    let start = 0;
    while (start < a.length && start < b.length && eq(a[start], b[start])) start++;
    let endA = a.length;
    let endB = b.length;
    while (endA > start && endB > start && eq(a[endA - 1], b[endB - 1])) {
        endA--;
        endB--;
    }
    const A = a.slice(start, endA);
    const B = b.slice(start, endB);
    if (A.length * B.length > 25_000_000) throw new Error("These inputs are too different and too long to compare here. Try smaller sections.");
    const dp: Uint32Array[] = Array.from({ length: A.length + 1 }, () => new Uint32Array(B.length + 1));
    for (let i = A.length - 1; i >= 0; i--) for (let j = B.length - 1; j >= 0; j--) dp[i][j] = eq(A[i], B[j]) ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const ops: DiffOp[] = a.slice(0, start).map((text) => ({ type: "same" as const, text }));
    let i = 0;
    let j = 0;
    while (i < A.length && j < B.length) {
        if (eq(A[i], B[j])) {
            ops.push({ type: "same", text: B[j] });
            i++;
            j++;
        } else if (dp[i + 1][j] >= dp[i][j + 1]) ops.push({ type: "del", text: A[i++] });
        else ops.push({ type: "add", text: B[j++] });
    }
    while (i < A.length) ops.push({ type: "del", text: A[i++] });
    while (j < B.length) ops.push({ type: "add", text: B[j++] });
    ops.push(...a.slice(endA).map((text) => ({ type: "same" as const, text })));
    return ops;
}

function normalizer(opts: Opts) {
    return (s: string) => {
        let out = s;
        if (opts.ignoreWhitespace === "true") out = out.replace(/\s+/g, " ").trim();
        if (opts.ignoreCase === "true") out = out.toLowerCase();
        return out;
    };
}

/** Unified-style line diff with +/- markers, a summary and optional context trimming. */
export function textDiff(a: string, b: string, opts: Opts = {}): string {
    if (!a && !b) return "";
    const norm = normalizer(opts);
    const ops = diffTokens(a.split(/\r?\n/), b.split(/\r?\n/), (x, y) => norm(x) === norm(y));
    const added = ops.filter((o) => o.type === "add").length;
    const removed = ops.filter((o) => o.type === "del").length;
    if (!added && !removed) return "✓ No differences.";
    const context = opts.context === "all" ? Infinity : Number(opts.context || 3);
    const keep = ops.map((op, i) => op.type !== "same" || ops.slice(Math.max(0, i - context), i + context + 1).some((o) => o.type !== "same"));
    const lines: string[] = [`${added} line${added === 1 ? "" : "s"} added, ${removed} removed`, ""];
    let skipped = false;
    let lineA = 0;
    let lineB = 0;
    ops.forEach((op, i) => {
        if (op.type !== "add") lineA++;
        if (op.type !== "del") lineB++;
        if (!keep[i]) {
            if (!skipped) lines.push("  …");
            skipped = true;
            return;
        }
        skipped = false;
        const mark = op.type === "add" ? "+" : op.type === "del" ? "-" : " ";
        const num = op.type === "add" ? `   ${String(lineB).padStart(4)}` : op.type === "del" ? `${String(lineA).padStart(4)}   ` : `${String(lineA).padStart(4)}${String(lineB).padStart(4)}`.slice(1);
        lines.push(`${mark} ${num.padEnd(8)}│ ${op.text}`);
    });
    if (opts.words === "true") {
        const words = diffTokens(a.split(/(\s+)/), b.split(/(\s+)/), (x, y) => norm(x) === norm(y));
        lines.push("", "Word changes:", words.map((w) => (w.type === "same" ? w.text : w.type === "add" ? `{+${w.text}+}` : `[-${w.text}-]`)).join(""));
    }
    return lines.join("\n");
}

function parseJson(text: string, label: string): unknown {
    try {
        return JSON.parse(text);
    } catch (error) {
        throw new Error(`${label} is not valid JSON: ${(error as Error).message}`);
    }
}

const show = (v: unknown) => {
    const s = JSON.stringify(v);
    return s === undefined ? "undefined" : s.length > 80 ? `${s.slice(0, 77)}…` : s;
};

export function jsonDiff(a: string, b: string, opts: Opts = {}): string {
    if (!a.trim() || !b.trim()) return "";
    const left = parseJson(a, "The first JSON");
    const right = parseJson(b, "The second JSON");
    const out: string[] = [];
    const walk = (x: unknown, y: unknown, path: string) => {
        if (JSON.stringify(x) === JSON.stringify(y)) return;
        const isObj = (v: unknown) => v !== null && typeof v === "object";
        if (isObj(x) && isObj(y) && Array.isArray(x) === Array.isArray(y)) {
            if (Array.isArray(x) && Array.isArray(y) && opts.arrays === "unordered") {
                const ys = y.map((v) => JSON.stringify(v));
                const xs = x.map((v) => JSON.stringify(v));
                x.forEach((v, i) => !ys.includes(xs[i]) && out.push(`- ${path}[${i}]: ${show(v)}`));
                y.forEach((v, i) => !xs.includes(ys[i]) && out.push(`+ ${path}[${i}]: ${show(v)}`));
                return;
            }
            const keys = [...new Set([...Object.keys(x as object), ...Object.keys(y as object)])];
            for (const k of keys) {
                const p = Array.isArray(x) ? `${path}[${k}]` : /^[A-Za-z_$][\w$]*$/.test(k) ? `${path}.${k}` : `${path}[${JSON.stringify(k)}]`;
                const hasX = Object.prototype.hasOwnProperty.call(x, k);
                const hasY = Object.prototype.hasOwnProperty.call(y, k);
                if (!hasY) out.push(`- ${p}: ${show((x as Record<string, unknown>)[k])}`);
                else if (!hasX) out.push(`+ ${p}: ${show((y as Record<string, unknown>)[k])}`);
                else walk((x as Record<string, unknown>)[k], (y as Record<string, unknown>)[k], p);
            }
            return;
        }
        out.push(`~ ${path || "(root)"}: ${show(x)} → ${show(y)}`);
    };
    walk(left, right, "$");
    if (!out.length) return "✓ The JSON documents are equal.";
    const counts = { "+": 0, "-": 0, "~": 0 };
    out.forEach((l) => counts[l[0] as "+" | "-" | "~"]++);
    return `${counts["+"]} added, ${counts["-"]} removed, ${counts["~"]} changed\n\n${out.join("\n")}`;
}

function csvTable(text: string, label: string): { header: string[]; rows: string[][] } {
    const first = text.split(/\r?\n/, 1)[0] ?? "";
    const delim = first.includes("\t") ? "\t" : first.split(";").length > first.split(",").length ? ";" : ",";
    const all = parseCsv(text.trim().replace(/\r\n?/g, "\n"), delim).filter((r) => !(r.length === 1 && r[0] === ""));
    if (!all.length) throw new Error(`${label} is empty.`);
    return { header: all[0], rows: all.slice(1) };
}

function colIndex(header: string[], name: string, label: string): number {
    const want = name.trim().toLowerCase();
    let idx = header.findIndex((h) => h.trim().toLowerCase() === want);
    if (idx < 0 && /^\d+$/.test(want)) idx = Number(want) - 1;
    if (idx < 0 || idx >= header.length) throw new Error(`${label} column "${name}" was not found. Columns: ${header.join(", ")}.`);
    return idx;
}

export function csvDiff(a: string, b: string, opts: Opts = {}): string {
    if (!a.trim() || !b.trim()) return "";
    const A = csvTable(a, "The first CSV");
    const B = csvTable(b, "The second CSV");
    const keyName = (opts.key ?? "").trim();
    if (!keyName) {
        const ops = diffTokens(A.rows.map((r) => r.join("\u0001")), B.rows.map((r) => r.join("\u0001")));
        const lines = ops.filter((o) => o.type !== "same").map((o) => `${o.type === "add" ? "+" : "-"} ${o.text.split("\u0001").join(", ")}`);
        return lines.length ? `${lines.filter((l) => l[0] === "+").length} rows added, ${lines.filter((l) => l[0] === "-").length} removed (compared in order; set a key column to match rows)\n\n${lines.join("\n")}` : "✓ No differences.";
    }
    const ka = colIndex(A.header, keyName, "Key");
    const kb = colIndex(B.header, keyName, "Key");
    const mapA = new Map(A.rows.map((r) => [r[ka] ?? "", r]));
    const mapB = new Map(B.rows.map((r) => [r[kb] ?? "", r]));
    const cols = [...new Set([...A.header, ...B.header])];
    const out: string[] = [];
    for (const k of mapA.keys()) if (!mapB.has(k)) out.push(`- [${k}] removed`);
    for (const [k, r] of mapB) if (!mapA.has(k)) out.push(`+ [${k}] added: ${r.join(", ")}`);
    for (const [k, ra] of mapA) {
        const rb = mapB.get(k);
        if (!rb) continue;
        const changes = cols
            .map((c) => [c, ra[A.header.indexOf(c)] ?? "", rb[B.header.indexOf(c)] ?? ""] as const)
            .filter(([, x, y]) => x !== y)
            .map(([c, x, y]) => `${c}: ${JSON.stringify(x)} → ${JSON.stringify(y)}`);
        if (changes.length) out.push(`~ [${k}] ${changes.join("; ")}`);
    }
    const added = A.header.filter((h) => !B.header.includes(h));
    const removed = B.header.filter((h) => !A.header.includes(h));
    if (added.length || removed.length) out.unshift(`Columns only in first: ${added.join(", ") || "none"}; only in second: ${removed.join(", ") || "none"}`);
    return out.length ? out.join("\n") : "✓ No differences.";
}

export function csvJoin(a: string, b: string, opts: Opts = {}): string {
    if (!a.trim() || !b.trim()) return "";
    const L = csvTable(a, "The left CSV");
    const R = csvTable(b, "The right CSV");
    const lk = colIndex(L.header, opts.leftKey || opts.key || L.header[0], "Left key");
    const rk = colIndex(R.header, opts.rightKey || opts.key || R.header[0], "Right key");
    const type = opts.type || "inner";
    const index = new Map<string, string[][]>();
    for (const r of R.rows) (index.get(r[rk] ?? "") ?? index.set(r[rk] ?? "", []).get(r[rk] ?? "")!).push(r);
    const rCols = R.header.map((h, i) => [h, i] as const).filter(([, i]) => i !== rk);
    const header = [...L.header, ...rCols.map(([h]) => (L.header.includes(h) ? `${h}_2` : h))];
    const out: string[][] = [header];
    const matched = new Set<string>();
    for (const l of L.rows) {
        const hits = index.get(l[lk] ?? "");
        if (hits) {
            matched.add(l[lk] ?? "");
            for (const r of hits) out.push([...l, ...rCols.map(([, i]) => r[i] ?? "")]);
        } else if (type === "left" || type === "full") out.push([...l, ...rCols.map(() => "")]);
    }
    if (type === "full" || type === "right") {
        for (const r of R.rows) {
            if (matched.has(r[rk] ?? "")) continue;
            const left = L.header.map((_, i) => (i === lk ? r[rk] ?? "" : ""));
            out.push([...left, ...rCols.map(([, i]) => r[i] ?? "")]);
        }
        if (type === "right") return stringifyCsv([header, ...out.slice(1).filter((row) => index.has(row[lk] ?? ""))]);
    }
    return stringifyCsv(out);
}

export function mailMerge(template: string, data: string, opts: Opts = {}): string {
    if (!template.trim() || !data.trim()) return "";
    const { header, rows } = csvTable(data, "The data");
    if (!rows.length) throw new Error("The data needs a header row and at least one row of values.");
    const keys = header.map((h) => h.trim());
    const missing = new Set<string>();
    const sep = opts.separator === "line" ? "\n\n" : opts.separator === "none" ? "\n" : "\n\n----------------------------------------\n\n";
    const docs = rows.map((r) =>
        template.replace(/\{\{\s*([^}|]+?)\s*(?:\|\s*([^}]*?)\s*)?\}\}/g, (_, name: string, fallback?: string) => {
            const i = keys.findIndex((k) => k.toLowerCase() === name.toLowerCase());
            if (i < 0) {
                missing.add(name);
                return fallback ?? `{{${name}}}`;
            }
            const v = r[i] ?? "";
            return v === "" && fallback !== undefined ? fallback : v;
        }),
    );
    const note = missing.size ? `\n\n# Unknown fields left unchanged: ${[...missing].join(", ")}. Columns: ${keys.join(", ")}.` : "";
    return docs.join(sep) + note;
}
