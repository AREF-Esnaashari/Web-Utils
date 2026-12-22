/**
 * DOM-free CSV and JSON transforms for the data text tools. Each function
 * takes the input text plus option values and returns text or stat rows;
 * invalid input throws an Error that says what to fix.
 */
import { parseCsv, stringifyCsv } from "@/lib/csv";
import type { StatRow } from "@/lib/text-stats";

type Opts = Record<string, string>;

const on = (opts: Opts, key: string) => opts[key] === "true";

const DELIMS: Record<string, string> = { comma: ",", tab: "\t", semicolon: ";", pipe: "|", space: " " };

function detectDelimiter(text: string): string {
    const first = text.split(/\r?\n/, 1)[0] ?? "";
    const counts = [",", "\t", ";", "|"].map((d) => [d, first.split(d).length - 1] as const);
    const best = counts.sort((a, b) => b[1] - a[1])[0];
    return best[1] > 0 ? best[0] : ",";
}

function delimiterOpt(opts: Opts, key: string, text: string): string {
    const value = opts[key] || "auto";
    return value === "auto" ? detectDelimiter(text) : DELIMS[value] ?? ",";
}

function table(text: string, opts: Opts = {}, key = "delimiter"): string[][] {
    if (!text.trim()) return [];
    const rows = parseCsv(text.replace(/\r\n?/g, "\n").replace(/\n+$/, ""), delimiterOpt(opts, key, text));
    return rows.filter((row) => !(row.length === 1 && row[0] === ""));
}

function withHeader(text: string, opts: Opts): { header: string[]; rows: string[][] } {
    const all = table(text, opts);
    if (!all.length) throw new Error("Paste CSV with a header row.");
    return { header: all[0], rows: all.slice(1) };
}

function columnIndex(header: string[], name: string, label = "Column"): number {
    const wanted = name.trim();
    if (!wanted) throw new Error(`Enter a ${label.toLowerCase()} name or number.`);
    let idx = header.findIndex((h) => h.trim().toLowerCase() === wanted.toLowerCase());
    if (idx < 0 && /^\d+$/.test(wanted)) idx = Number(wanted) - 1;
    if (idx < 0 || idx >= header.length) throw new Error(`${label} "${wanted}" was not found. Columns: ${header.join(", ")}.`);
    return idx;
}

function parseJson(text: string): unknown {
    try {
        return JSON.parse(text);
    } catch (error) {
        throw new Error(`Invalid JSON: ${jsonErrorPosition(text, error as Error)}`);
    }
}

function jsonErrorPosition(text: string, error: Error): string {
    const pos = /position (\d+)/.exec(error.message)?.[1];
    if (pos === undefined) return error.message;
    const before = text.slice(0, Number(pos));
    const line = before.split("\n").length;
    const column = Number(pos) - before.lastIndexOf("\n");
    return `${error.message.replace(/ in JSON at position \d+.*$/, "")} at line ${line}, column ${column}.`;
}

// ---------------------------------------------------------------- Delimiters

export function convertDelimiter(text: string, opts: Opts): string {
    const rows = table(text, opts, "from");
    return stringifyCsv(rows, DELIMS[opts.to || "comma"] ?? ",");
}

export const tsvToCsv = (text: string) => stringifyCsv(table(text, { delimiter: "tab" }), ",");
export const csvToTsv = (text: string, opts: Opts) =>
    table(text, { delimiter: opts.delimiter || "comma" })
        .map((row) => row.map((cell) => cell.replace(/[\t\n\r]+/g, " ")).join("\t"))
        .join("\n");

export function transposeCsv(text: string, opts: Opts): string {
    const rows = table(text, opts);
    const width = Math.max(0, ...rows.map((r) => r.length));
    return stringifyCsv(Array.from({ length: width }, (_, c) => rows.map((r) => r[c] ?? "")), delimiterOpt(opts, "delimiter", text));
}

export function csvDuplicateRows(text: string, opts: Opts): string {
    const { header, rows } = withHeader(text, opts);
    const keyCols = (opts.columns ?? "").trim() ? opts.columns.split(",").map((c) => columnIndex(header, c)) : null;
    const norm = (row: string[]) => (keyCols ? keyCols.map((i) => row[i] ?? "") : row).map((c) => (on(opts, "ignoreCase") ? c.trim().toLowerCase() : c.trim())).join("\u0001");
    const seen = new Map<string, number>();
    rows.forEach((r) => seen.set(norm(r), (seen.get(norm(r)) ?? 0) + 1));
    const delim = delimiterOpt(opts, "delimiter", text);
    if (opts.mode === "show") {
        const dupes = rows.filter((r) => (seen.get(norm(r)) ?? 0) > 1);
        return dupes.length ? stringifyCsv([header, ...dupes], delim) : "No duplicate rows found.";
    }
    const kept = new Set<string>();
    const unique = rows.filter((r) => {
        const k = norm(r);
        if (kept.has(k)) return false;
        kept.add(k);
        return true;
    });
    return stringifyCsv([header, ...unique], delim);
}

/** Seeded PRNG so a sample can be reproduced. */
function mulberry32(seed: number) {
    return () => {
        seed |= 0;
        seed = (seed + 0x6d2b79f5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

export function csvRandomSample(text: string, opts: Opts): string {
    const { header, rows } = withHeader(text, opts);
    const size = Number(opts.size || 10);
    if (!Number.isInteger(size) || size < 1) throw new Error("Sample size must be a whole number of at least 1.");
    const seedText = (opts.seed ?? "").trim();
    const random = seedText ? mulberry32([...seedText].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261)) : Math.random;
    const idx = rows.map((_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    const chosen = idx.slice(0, size);
    if (on(opts, "keepOrder")) chosen.sort((a, b) => a - b);
    return stringifyCsv([header, ...chosen.map((i) => rows[i])], delimiterOpt(opts, "delimiter", text));
}

const isMissing = (value: string | undefined) => value === undefined || /^\s*$|^(null|nil|none|n\/a|na|nan|undefined|-)$/i.test(value.trim());

export function csvMissingValues(text: string, opts: Opts): StatRow[] {
    const { header, rows } = withHeader(text, opts);
    let total = 0;
    const perColumn = header.map((name, i) => {
        const missing = rows.filter((r) => isMissing(r[i])).length;
        total += missing;
        return { label: name || `Column ${i + 1}`, value: `${missing} missing (${rows.length ? ((missing / rows.length) * 100).toFixed(1) : "0.0"}%)` };
    });
    const incomplete = rows.filter((r) => header.some((_, i) => isMissing(r[i]))).length;
    return [
        { label: "Missing cells", value: `${total} of ${rows.length * header.length}`, primary: true },
        { label: "Rows with a missing value", value: `${incomplete} of ${rows.length}` },
        ...perColumn,
    ];
}

export function cleanCsv(text: string, opts: Opts): string {
    let rows = table(text, opts);
    if (on(opts, "trim")) rows = rows.map((r) => r.map((c) => c.trim().replace(/\s+/g, " ")));
    if (on(opts, "emptyRows")) rows = rows.filter((r) => r.some((c) => c.trim() !== ""));
    if (on(opts, "emptyColumns") && rows.length) {
        const width = Math.max(...rows.map((r) => r.length));
        const keep = Array.from({ length: width }, (_, i) => rows.slice(1).some((r) => (r[i] ?? "").trim() !== ""));
        rows = rows.map((r) => r.filter((_, i) => keep[i]));
    }
    if (on(opts, "dedupe")) {
        const seen = new Set<string>();
        rows = rows.filter((r, i) => {
            const k = r.join("\u0001");
            if (i > 0 && seen.has(k)) return false;
            seen.add(k);
            return true;
        });
    }
    if (on(opts, "pad") && rows.length) {
        const width = Math.max(...rows.map((r) => r.length));
        rows = rows.map((r) => [...r, ...Array(width - r.length).fill("")]);
    }
    return stringifyCsv(rows, delimiterOpt(opts, "delimiter", text));
}

export function formatCsv(text: string, opts: Opts): string {
    const rows = table(text, opts);
    const out = DELIMS[opts.to || "comma"] ?? ",";
    if (opts.quote === "all") return rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(out)).join("\n");
    if (opts.quote === "aligned") {
        const width = Math.max(0, ...rows.map((r) => r.length));
        const sizes = Array.from({ length: width }, (_, i) => Math.max(...rows.map((r) => (r[i] ?? "").length)));
        return rows.map((r) => sizes.map((s, i) => (r[i] ?? "").padEnd(s)).join(" | ").trimEnd()).join("\n");
    }
    return stringifyCsv(rows, out);
}

type ColumnType = "empty" | "integer" | "decimal" | "boolean" | "date" | "text";

function detectType(values: string[]): ColumnType {
    const filled = values.map((v) => v.trim()).filter((v) => !isMissing(v));
    if (!filled.length) return "empty";
    if (filled.every((v) => /^[-+]?\d+$/.test(v.replace(/,/g, "")))) return "integer";
    if (filled.every((v) => /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(v.replace(/,/g, "")))) return "decimal";
    if (filled.every((v) => /^(true|false|yes|no|0|1)$/i.test(v))) return "boolean";
    if (filled.every((v) => /^\d{4}-\d{2}-\d{2}([ T]\d{2}:\d{2}(:\d{2})?)?/.test(v) || /^\d{1,2}[/.-]\d{1,2}[/.-]\d{2,4}$/.test(v))) return "date";
    return "text";
}

export function analyzeCsv(text: string, opts: Opts): StatRow[] {
    const { header, rows } = withHeader(text, opts);
    const widths = new Set(rows.map((r) => r.length));
    const out: StatRow[] = [
        { label: "Rows (excluding header)", value: rows.length.toLocaleString("en-US"), primary: true },
        { label: "Columns", value: String(header.length), primary: true },
        { label: "Ragged rows", value: String(rows.filter((r) => r.length !== header.length).length) },
        { label: "Detected delimiter", value: { ",": "comma", "\t": "tab", ";": "semicolon", "|": "pipe" }[delimiterOpt(opts, "delimiter", text)] ?? "comma" },
    ];
    if (widths.size > 1) out[2].value += ` (widths ${[...widths].sort((a, b) => a - b).join(", ")})`;
    header.forEach((name, i) => {
        const values = rows.map((r) => r[i] ?? "");
        const type = detectType(values);
        const filled = values.filter((v) => !isMissing(v));
        const unique = new Set(filled).size;
        let extra = "";
        if (type === "integer" || type === "decimal") {
            const nums = filled.map((v) => Number(v.replace(/,/g, "")));
            const min = Math.min(...nums);
            const max = Math.max(...nums);
            const mean = nums.reduce((s, n) => s + n, 0) / nums.length;
            extra = `, min ${min}, max ${max}, mean ${Number(mean.toFixed(4))}`;
        }
        out.push({ label: name || `Column ${i + 1}`, value: `${type}, ${unique} unique, ${values.length - filled.length} missing${extra}` });
    });
    return out;
}

// ---------------------------------------------------------------- Column operations

export function csvSortFilter(text: string, opts: Opts): string {
    const { header, rows } = withHeader(text, opts);
    let out = rows;
    const filter = (opts.filter ?? "").trim();
    if (filter) {
        const fIdx = (opts.filterColumn ?? "").trim() ? columnIndex(header, opts.filterColumn, "Filter column") : -1;
        const needle = filter.toLowerCase();
        out = out.filter((r) => (fIdx < 0 ? r : [r[fIdx] ?? ""]).some((c) => c.toLowerCase().includes(needle)));
    }
    if ((opts.sortColumn ?? "").trim()) {
        const sIdx = columnIndex(header, opts.sortColumn, "Sort column");
        const dir = opts.order === "desc" ? -1 : 1;
        const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });
        out = [...out].sort((a, b) => {
            const x = a[sIdx] ?? "";
            const y = b[sIdx] ?? "";
            const nx = Number(x.replace(/,/g, ""));
            const ny = Number(y.replace(/,/g, ""));
            if (x.trim() && y.trim() && Number.isFinite(nx) && Number.isFinite(ny)) return (nx - ny) * dir;
            return collator.compare(x, y) * dir;
        });
    }
    return stringifyCsv([header, ...out], delimiterOpt(opts, "delimiter", text));
}

export function csvSplitColumn(text: string, opts: Opts): string {
    const { header, rows } = withHeader(text, opts);
    const idx = columnIndex(header, opts.column ?? "");
    const sep = opts.separator === "" || opts.separator === undefined ? " " : opts.separator.replace(/\\t/g, "\t");
    const parts = rows.map((r) => (r[idx] ?? "").split(sep));
    const count = Math.max(1, ...parts.map((p) => p.length));
    const max = Number(opts.max || 0);
    const n = max > 0 ? Math.min(count, max) : count;
    const split = (p: string[]) => (p.length > n ? [...p.slice(0, n - 1), p.slice(n - 1).join(sep)] : [...p, ...Array(n - p.length).fill("")]);
    const names = Array.from({ length: n }, (_, i) => `${header[idx]}_${i + 1}`);
    const keep = !on(opts, "remove");
    const build = (row: string[], extra: string[]) => [...row.slice(0, idx + (keep ? 1 : 0)), ...extra, ...row.slice(idx + 1)];
    return stringifyCsv([build(header, names), ...rows.map((r, i) => build(r, split(parts[i])))], delimiterOpt(opts, "delimiter", text));
}

export function csvMergeColumns(text: string, opts: Opts): string {
    const { header, rows } = withHeader(text, opts);
    const cols = (opts.columns ?? "").split(",").filter((c) => c.trim()).map((c) => columnIndex(header, c));
    if (cols.length < 2) throw new Error("List at least two columns to merge, separated by commas.");
    const sep = (opts.separator ?? " ").replace(/\\t/g, "\t");
    const name = (opts.name ?? "").trim() || cols.map((i) => header[i]).join("_");
    const remove = on(opts, "remove");
    const merge = (r: string[]) => cols.map((i) => r[i] ?? "").filter((v) => !on(opts, "skipEmpty") || v.trim()).join(sep);
    const build = (r: string[], merged: string) => [...r.filter((_, i) => !(remove && cols.includes(i))), merged];
    return stringifyCsv([build(header, name), ...rows.map((r) => build(r, merge(r)))], delimiterOpt(opts, "delimiter", text));
}

// ---------------------------------------------------------------- SQL

function sqlIdent(name: string, dialect: string): string {
    const clean = name.trim() || "column";
    if (dialect === "mysql") return `\`${clean.replace(/`/g, "``")}\``;
    if (dialect === "sqlserver") return `[${clean.replace(/]/g, "]]")}]`;
    return `"${clean.replace(/"/g, '""')}"`;
}

function sqlValue(value: unknown, detect: boolean): string {
    if (value === null || value === undefined) return "NULL";
    if (typeof value === "number" && Number.isFinite(value)) return String(value);
    if (typeof value === "boolean") return value ? "TRUE" : "FALSE";
    if (typeof value === "object") return `'${JSON.stringify(value).replace(/'/g, "''")}'`;
    const text = String(value);
    if (detect) {
        if (/^(null)?$/i.test(text.trim())) return "NULL";
        if (/^-?(0|[1-9]\d*)(\.\d+)?$/.test(text.trim())) return text.trim();
    }
    return `'${text.replace(/'/g, "''")}'`;
}

function insertStatements(table: string, columns: string[], rows: unknown[][], opts: Opts): string {
    const dialect = opts.dialect || "postgres";
    const name = table.trim() || "my_table";
    const tableSql = name.split(".").map((p) => sqlIdent(p, dialect)).join(".");
    const cols = columns.map((c) => sqlIdent(c, dialect)).join(", ");
    const detect = opts.types !== "text";
    const values = rows.map((r) => `(${columns.map((_, i) => sqlValue(r[i], detect)).join(", ")})`);
    if (!values.length) return "";
    if (opts.batch === "single") return `INSERT INTO ${tableSql} (${cols}) VALUES\n${values.join(",\n")};`;
    return values.map((v) => `INSERT INTO ${tableSql} (${cols}) VALUES ${v};`).join("\n");
}

export function csvToSql(text: string, opts: Opts): string {
    const { header, rows } = withHeader(text, opts);
    const sql = insertStatements(opts.table ?? "", header, rows, opts);
    if (!on(opts, "create")) return sql;
    const dialect = opts.dialect || "postgres";
    const types = header.map((_, i) => {
        const t = detectType(rows.map((r) => r[i] ?? ""));
        return t === "integer" ? "INTEGER" : t === "decimal" ? "NUMERIC" : t === "boolean" ? "BOOLEAN" : t === "date" ? "DATE" : "TEXT";
    });
    const name = (opts.table ?? "").trim() || "my_table";
    const create = `CREATE TABLE ${name.split(".").map((p) => sqlIdent(p, dialect)).join(".")} (\n${header.map((h, i) => `    ${sqlIdent(h, dialect)} ${types[i]}`).join(",\n")}\n);`;
    return `${create}\n\n${sql}`;
}

export function jsonToSql(text: string, opts: Opts): string {
    const data = parseJson(text);
    const list = Array.isArray(data) ? data : [data];
    if (!list.length || !list.every((r) => r && typeof r === "object" && !Array.isArray(r))) throw new Error("Enter a JSON object or an array of objects, one per row.");
    const columns = [...new Set(list.flatMap((r) => Object.keys(r as object)))];
    return insertStatements(opts.table ?? "", columns, list.map((r) => columns.map((c) => (r as Record<string, unknown>)[c])), { ...opts, types: "json" });
}

export function sqlInClause(text: string, opts: Opts): string {
    let items = text.split(opts.split === "comma" ? /[,\n]/ : /\r?\n/).map((s) => s.trim()).filter(Boolean);
    if (on(opts, "unique")) items = [...new Set(items)];
    if (!items.length) return "";
    const quote = opts.quote || "auto";
    const numeric = items.every((i) => /^-?\d+(\.\d+)?$/.test(i));
    const fmt = (i: string) => (quote === "none" || (quote === "auto" && numeric) ? i : quote === "double" ? `"${i.replace(/"/g, '""')}"` : `'${i.replace(/'/g, "''")}'`);
    const column = (opts.column ?? "").trim();
    const list = `(${items.map(fmt).join(", ")})`;
    return column ? `${column} IN ${list}` : list;
}

// ---------------------------------------------------------------- JSON

export function jsonToCsvText(text: string, opts: Opts): string {
    const data = parseJson(text);
    const rows = Array.isArray(data) ? data : [data];
    if (!rows.length || !rows.every((r) => r && typeof r === "object" && !Array.isArray(r))) throw new Error("Enter a JSON object or an array of objects, one per row.");
    const flat = on(opts, "flatten") ? rows.map((r) => flattenObject(r as Record<string, unknown>, ".")) : (rows as Record<string, unknown>[]);
    const header = [...new Set(flat.flatMap((r) => Object.keys(r)))];
    const cell = (v: unknown) => (v === null || v === undefined ? "" : typeof v === "object" ? JSON.stringify(v) : String(v));
    return stringifyCsv([header, ...flat.map((r) => header.map((h) => cell(r[h])))], DELIMS[opts.to || "comma"] ?? ",");
}

export function csvJsonConvert(text: string, opts: Opts): string {
    if (opts.direction === "json-to-csv") return jsonToCsvText(text, {});
    const { header, rows } = withHeader(text, opts);
    const names = header.map((h, i) => h.trim() || `column_${i + 1}`);
    const typed = on(opts, "types");
    const value = (v: string) => {
        if (!typed) return v;
        if (/^-?(0|[1-9]\d*)(\.\d+)?$/.test(v.trim())) return Number(v);
        if (/^(true|false)$/i.test(v.trim())) return v.trim().toLowerCase() === "true";
        if (v === "") return null;
        return v;
    };
    if (opts.direction === "csv-to-arrays") return JSON.stringify([names, ...rows.map((r) => r.map(value))], null, 2);
    return JSON.stringify(rows.map((r) => Object.fromEntries(names.map((n, i) => [n, value(r[i] ?? "")]))), null, 2);
}

export function flattenObject(obj: unknown, sep: string, prefix = "", out: Record<string, unknown> = {}): Record<string, unknown> {
    if (obj && typeof obj === "object") {
        const entries = Array.isArray(obj) ? obj.map((v, i) => [String(i), v] as const) : Object.entries(obj);
        if (!entries.length && prefix) out[prefix] = Array.isArray(obj) ? [] : {};
        for (const [k, v] of entries) flattenObject(v, sep, prefix ? `${prefix}${sep}${k}` : k, out);
    } else out[prefix] = obj;
    return out;
}

export function jsonFlatten(text: string, opts: Opts): string {
    const data = parseJson(text);
    if (!data || typeof data !== "object") throw new Error("Enter a JSON object or array to flatten.");
    return JSON.stringify(flattenObject(data, opts.separator || "."), null, 2);
}

export function jsonUnflatten(text: string, opts: Opts): string {
    const data = parseJson(text);
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("Enter a flat JSON object whose keys are paths like a.b.0.c.");
    const sep = opts.separator || ".";
    const root: Record<string, unknown> = {};
    for (const [path, value] of Object.entries(data)) {
        const keys = path.split(sep);
        let node: Record<string, unknown> | unknown[] = root;
        keys.forEach((key, i) => {
            const last = i === keys.length - 1;
            const container = node as Record<string, unknown>;
            if (last) container[key] = value;
            else {
                if (container[key] === undefined || typeof container[key] !== "object" || container[key] === null) container[key] = /^\d+$/.test(keys[i + 1]) ? [] : {};
                node = container[key] as Record<string, unknown>;
            }
        });
    }
    return JSON.stringify(root, null, 2);
}

export function jsonStringEscape(text: string, opts: Opts): string {
    const escaped = JSON.stringify(text);
    return on(opts, "quotes") ? escaped : escaped.slice(1, -1);
}

export function jsonStringUnescape(text: string): string {
    const body = text.trim();
    const quoted = body.startsWith('"') && body.endsWith('"') && body.length >= 2 ? body : `"${body.replace(/(?<!\\)"/g, '\\"')}"`;
    try {
        const value = JSON.parse(quoted.replace(/\n/g, "\\n").replace(/\t/g, "\\t").replace(/\r/g, "\\r"));
        if (typeof value !== "string") throw new Error();
        return value;
    } catch {
        throw new Error("That is not a valid JSON-escaped string. Check for a lone backslash or a bad \\u escape.");
    }
}

export function jsonMinify(text: string): string {
    return JSON.stringify(parseJson(text));
}

function sortKeys(value: unknown, desc: boolean, arrays: boolean): unknown {
    if (Array.isArray(value)) {
        const mapped = value.map((v) => sortKeys(v, desc, arrays));
        return arrays ? mapped.sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)) * (desc ? -1 : 1)) : mapped;
    }
    if (value && typeof value === "object") {
        const keys = Object.keys(value).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }) * (desc ? -1 : 1));
        return Object.fromEntries(keys.map((k) => [k, sortKeys((value as Record<string, unknown>)[k], desc, arrays)]));
    }
    return value;
}

export function jsonSortKeys(text: string, opts: Opts): string {
    const indent = opts.indent === "tab" ? "\t" : Number(opts.indent || 2);
    return JSON.stringify(sortKeys(parseJson(text), opts.order === "desc", on(opts, "arrays")), null, indent);
}

export function validateJson(text: string): StatRow[] {
    if (!text.trim()) return [];
    const data = parseJson(text);
    let depth = 0;
    let keys = 0;
    let values = 0;
    const walk = (v: unknown, d: number) => {
        depth = Math.max(depth, d);
        if (Array.isArray(v)) v.forEach((x) => walk(x, d + 1));
        else if (v && typeof v === "object") for (const [, x] of Object.entries(v)) {
            keys++;
            walk(x, d + 1);
        }
        else values++;
    };
    walk(data, 0);
    const type = Array.isArray(data) ? `array (${data.length} items)` : data === null ? "null" : typeof data;
    return [
        { label: "Result", value: "Valid JSON", primary: true },
        { label: "Top-level type", value: type },
        { label: "Keys", value: keys.toLocaleString("en-US") },
        { label: "Primitive values", value: values.toLocaleString("en-US") },
        { label: "Maximum depth", value: String(depth) },
        { label: "Minified size", value: `${new TextEncoder().encode(JSON.stringify(data)).length.toLocaleString("en-US")} bytes` },
    ];
}

const xmlEscape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const xmlName = (s: string) => {
    const n = s.replace(/[^A-Za-z0-9_.-]/g, "_");
    return /^[A-Za-z_]/.test(n) && !/^xml/i.test(n) ? n : `_${n}`;
};

export function jsonToXml(text: string, opts: Opts): string {
    const data = parseJson(text);
    const root = xmlName(opts.root || "root");
    const itemName = xmlName(opts.item || "item");
    const indent = opts.indent === "none" ? "" : "  ";
    const nl = indent ? "\n" : "";
    const attrs = on(opts, "attributes");
    const node = (name: string, value: unknown, level: number): string => {
        const pad = indent.repeat(level);
        if (Array.isArray(value)) return value.map((v) => node(name, v, level)).join(nl);
        if (value === null || value === undefined) return `${pad}<${name}/>`;
        if (typeof value === "object") {
            const entries = Object.entries(value);
            const attrPart = attrs ? entries.filter(([k]) => k.startsWith("@")).map(([k, v]) => ` ${xmlName(k.slice(1))}="${xmlEscape(String(v))}"`).join("") : "";
            const children = entries.filter(([k]) => !(attrs && k.startsWith("@")));
            const textChild = children.find(([k]) => k === "#text");
            const rest = children.filter(([k]) => k !== "#text");
            if (!rest.length) return textChild ? `${pad}<${name}${attrPart}>${xmlEscape(String(textChild[1]))}</${name}>` : `${pad}<${name}${attrPart}/>`;
            return `${pad}<${name}${attrPart}>${nl}${rest.map(([k, v]) => node(xmlName(k), v, level + 1)).join(nl)}${nl}${pad}</${name}>`;
        }
        return `${pad}<${name}>${xmlEscape(String(value))}</${name}>`;
    };
    const body = Array.isArray(data)
        ? `<${root}>${nl}${data.map((v) => node(itemName, v, 1)).join(nl)}${nl}</${root}>`
        : data && typeof data === "object" && Object.keys(data).length === 1 && !opts.root
          ? node(xmlName(Object.keys(data)[0]), Object.values(data)[0], 0)
          : node(root, data, 0);
    return `<?xml version="1.0" encoding="UTF-8"?>${nl || "\n"}${body}`;
}

export function ndjsonConvert(text: string, opts: Opts): string {
    if (opts.direction === "to-json") {
        const items = text
            .split(/\r?\n/)
            .map((l, i) => [l.trim(), i + 1] as const)
            .filter(([l]) => l)
            .map(([l, n]) => {
                try {
                    return JSON.parse(l) as unknown;
                } catch {
                    throw new Error(`Line ${n} is not valid JSON.`);
                }
            });
        return JSON.stringify(items, null, 2);
    }
    const data = parseJson(text);
    if (!Array.isArray(data)) throw new Error("Enter a JSON array; each item becomes one NDJSON line.");
    return data.map((item) => JSON.stringify(item)).join("\n");
}

export function jsonSchema(text: string, opts: Opts): string {
    const data = parseJson(text);
    const required = opts.required !== "false";
    const infer = (v: unknown): Record<string, unknown> => {
        if (v === null) return { type: "null" };
        if (Array.isArray(v)) {
            if (!v.length) return { type: "array", items: {} };
            const schemas = v.map(infer);
            const merged = schemas.reduce(mergeSchema);
            return { type: "array", items: merged };
        }
        if (typeof v === "object") {
            const props = Object.fromEntries(Object.entries(v as object).map(([k, x]) => [k, infer(x)]));
            return { type: "object", properties: props, ...(required ? { required: Object.keys(props) } : {}) };
        }
        if (typeof v === "number") return { type: Number.isInteger(v) ? "integer" : "number" };
        if (typeof v === "string") {
            if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(v)) return { type: "string", format: "date-time" };
            if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return { type: "string", format: "date" };
            if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) return { type: "string", format: "email" };
            if (/^https?:\/\//.test(v)) return { type: "string", format: "uri" };
            if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v)) return { type: "string", format: "uuid" };
            return { type: "string" };
        }
        return { type: typeof v };
    };
    const mergeSchema = (a: Record<string, unknown>, b: Record<string, unknown>): Record<string, unknown> => {
        if (a.type === "object" && b.type === "object") {
            const pa = a.properties as Record<string, Record<string, unknown>>;
            const pb = b.properties as Record<string, Record<string, unknown>>;
            const keys = [...new Set([...Object.keys(pa), ...Object.keys(pb)])];
            const props = Object.fromEntries(keys.map((k) => [k, pa[k] && pb[k] ? mergeSchema(pa[k], pb[k]) : pa[k] ?? pb[k]]));
            const req = required ? ((a.required as string[]) ?? []).filter((k) => ((b.required as string[]) ?? []).includes(k)) : undefined;
            return { type: "object", properties: props, ...(req ? { required: req } : {}) };
        }
        if (JSON.stringify(a) === JSON.stringify(b)) return a;
        if ((a.type === "integer" && b.type === "number") || (a.type === "number" && b.type === "integer")) return { type: "number" };
        const types = [...new Set([a.type, b.type].flat())];
        return { type: types };
    };
    return JSON.stringify({ $schema: "https://json-schema.org/draft/2020-12/schema", title: opts.title || "Root", ...infer(data) }, null, 2);
}

// ---------------------------------------------------------------- Frequency and env files

export function frequencyCount(text: string, opts: Opts): string {
    const mode = opts.mode || "lines";
    const ci = on(opts, "ignoreCase");
    const items =
        mode === "words"
            ? (text.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) ?? [])
            : mode === "characters"
              ? [...text].filter((c) => !/\s/.test(c))
              : text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const counts = new Map<string, number>();
    for (const item of items) {
        const key = ci ? item.toLowerCase() : item;
        counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    if (!items.length) return "";
    const sorted = [...counts].sort((a, b) => (opts.sort === "alpha" ? a[0].localeCompare(b[0]) : b[1] - a[1] || a[0].localeCompare(b[0])));
    return sorted.map(([k, n]) => `${n}\t${((n / items.length) * 100).toFixed(1)}%\t${k}`).join("\n");
}

function unquote(value: string): string {
    const v = value.trim();
    if (v.length >= 2 && v[0] === '"' && v.endsWith('"')) return v.slice(1, -1).replace(/\\n/g, "\n").replace(/\\"/g, '"').replace(/\\\\/g, "\\");
    if (v.length >= 2 && v[0] === "'" && v.endsWith("'")) return v.slice(1, -1);
    return v.replace(/\s+#.*$/, "");
}

export function dotenvIniConvert(text: string, opts: Opts): string {
    const toIni = opts.direction !== "ini-to-env";
    const out: string[] = [];
    if (toIni) {
        const sections = new Map<string, string[]>();
        const add = (section: string, line: string) => (sections.get(section) ?? sections.set(section, []).get(section)!).push(line);
        text.split(/\r?\n/).forEach((raw, i) => {
            const line = raw.trim();
            if (!line) return;
            if (line.startsWith("#")) return add("", `;${line.slice(1)}`);
            const m = /^(?:export\s+)?([A-Za-z_][A-Za-z0-9_.-]*)\s*=\s*(.*)$/.exec(line);
            if (!m) throw new Error(`Line ${i + 1} is not KEY=value.`);
            const value = unquote(m[2]);
            const split = opts.sections === "true" ? /^([A-Za-z0-9]+)__(.+)$/.exec(m[1]) : null;
            const needsQuote = /[;#"=]|^\s|\s$/.test(value) || value.includes("\n");
            const iniValue = needsQuote ? `"${value.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n")}"` : value;
            if (split) add(split[1], `${split[2]} = ${iniValue}`);
            else add("", `${m[1]} = ${iniValue}`);
        });
        for (const [section, entries] of sections) {
            if (section) out.push("", `[${section}]`);
            out.push(...entries);
        }
        return out.join("\n").trim();
    }
    let section = "";
    text.split(/\r?\n/).forEach((raw, i) => {
        const line = raw.trim();
        if (!line) return;
        if (/^[;#]/.test(line)) return void out.push(`#${line.slice(1)}`);
        const sec = /^\[([^\]]+)\]$/.exec(line);
        if (sec) return void (section = sec[1].trim());
        const m = /^([^=:]+?)\s*[=:]\s*(.*)$/.exec(line);
        if (!m) throw new Error(`Line ${i + 1} is not key = value.`);
        const key = `${section ? `${section}__` : ""}${m[1]}`.toUpperCase().replace(/[^A-Z0-9_]/g, "_");
        const value = unquote(m[2]);
        out.push(`${key}=${/[\s#"'$\\]/.test(value) || value === "" ? `"${value.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n")}"` : value}`);
    });
    return out.join("\n");
}
