/** Parquet viewer: schema, row groups and rows, with CSV and JSON export (hyparquet, read on demand). */

import { gunzipSync } from "fflate";

export interface PqIn {
    name: string;
    bytes: Uint8Array;
    type?: string;
}

export interface PqOut {
    text?: string;
    files?: { name: string; bytes: Uint8Array; mime: string }[];
}

type Fields = Record<string, string>;
const stem = (n: string) => n.replace(/\.[^.]+$/, "") || "data";

/** JSON-safe cell: BigInt as number or string, dates as ISO, bytes as hex, nested values as JSON. */
export function cell(v: unknown): unknown {
    if (typeof v === "bigint") return v <= BigInt(Number.MAX_SAFE_INTEGER) && v >= BigInt(-Number.MAX_SAFE_INTEGER) ? Number(v) : v.toString();
    if (v instanceof Date) return Number.isNaN(v.getTime()) ? null : v.toISOString();
    if (v instanceof Uint8Array) return Array.from(v.subarray(0, 64), (b) => b.toString(16).padStart(2, "0")).join("") + (v.length > 64 ? "…" : "");
    if (Array.isArray(v)) return v.map(cell);
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, cell(x)]));
    return v;
}

const csvCell = (v: unknown) => {
    const c = cell(v);
    const s = c === null || c === undefined ? "" : typeof c === "object" ? JSON.stringify(c) : String(c);
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function rowsToCsv(columns: string[], rows: Record<string, unknown>[]): string {
    return [columns.map(csvCell).join(","), ...rows.map((r) => columns.map((c) => csvCell(r[c])).join(","))].join("\n");
}

export function textTable(columns: string[], rows: Record<string, unknown>[], maxWidth = 28): string {
    const show = (v: unknown) => {
        const c = cell(v);
        const s = c === null || c === undefined ? "∅" : typeof c === "object" ? JSON.stringify(c) : String(c);
        return s.length > maxWidth ? `${s.slice(0, maxWidth - 1)}…` : s;
    };
    const widths = columns.map((c) => Math.min(maxWidth, Math.max(c.length, ...rows.map((r) => show(r[c]).length))));
    const line = (cells: string[]) => cells.map((s, i) => s.padEnd(widths[i])).join(" │ ");
    return [line(columns.map((c) => (c.length > maxWidth ? `${c.slice(0, maxWidth - 1)}…` : c))), widths.map((w) => "─".repeat(w)).join("─┼─"), ...rows.map((r) => line(columns.map((c) => show(r[c]))))].join("\n");
}

export async function viewParquet(files: PqIn[], fields: Fields = {}): Promise<PqOut> {
    const f = files[0];
    if (!f) throw new Error("Choose a .parquet file.");
    if (String.fromCharCode(...f.bytes.subarray(0, 4)) !== "PAR1" || String.fromCharCode(...f.bytes.subarray(f.bytes.length - 4)) !== "PAR1") throw new Error("This is not a Parquet file (it must start and end with PAR1).");
    const { parquetMetadata, parquetReadObjects, parquetSchema } = await import("hyparquet");
    const file = f.bytes.slice().buffer;
    const meta = parquetMetadata(file);
    const schema = parquetSchema(meta);
    const columns = schema.children.map((c) => c.element.name);
    const total = Number(meta.num_rows);
    const start = Math.max(0, Math.min(total, Math.round(Number(fields.start) || 0)));
    const limit = Math.max(1, Math.min(100000, Math.round(Number(fields.rows) || 100)));
    const compressors = { GZIP: (input: Uint8Array) => gunzipSync(input) };
    let rows: Record<string, unknown>[];
    try {
        rows = (await parquetReadObjects({ file, metadata: meta, rowStart: start, rowEnd: Math.min(total, start + limit), compressors })) as Record<string, unknown>[];
    } catch (e) {
        const msg = (e as Error).message;
        throw new Error(/compress|codec|ZSTD|BROTLI|LZ4/i.test(msg) ? `This file uses a compression codec the viewer does not support yet (${msg}). Snappy, GZIP and uncompressed files work.` : `Could not read rows: ${msg}`);
    }
    const codecs = [...new Set(meta.row_groups.flatMap((g) => g.columns.map((c) => c.meta_data?.codec ?? "?")))];
    const describe = schema.children.map((c) => {
        const e = c.element;
        const t = e.logical_type?.type ?? e.converted_type ?? e.type ?? (c.children.length ? "GROUP" : "?");
        return `  ${e.name}: ${t}${e.repetition_type === "OPTIONAL" ? " (nullable)" : e.repetition_type === "REPEATED" ? " (repeated)" : ""}`;
    });
    const kv = (meta.key_value_metadata ?? []).filter((x) => x.key !== "ARROW:schema").map((x) => `  ${x.key}: ${(x.value ?? "").slice(0, 200)}`);
    const preview = rows.slice(0, 30);
    const json = JSON.stringify(rows.map((r) => cell(r)), null, 2);
    return {
        text: [
            `${f.name}: ${total.toLocaleString("en-US")} rows × ${columns.length} columns in ${meta.row_groups.length} row group${meta.row_groups.length === 1 ? "" : "s"}`,
            `Created by: ${meta.created_by ?? "unknown"} · Parquet version ${meta.version} · codecs: ${codecs.join(", ")}`,
            "",
            "Schema:",
            ...describe,
            kv.length ? `\nFile metadata:\n${kv.join("\n")}` : "",
            "",
            `Rows ${start + 1}–${start + rows.length}${rows.length > preview.length ? ` (first ${preview.length} shown; all ${rows.length} are in the downloads)` : ""}:`,
            textTable(columns, preview),
        ].join("\n"),
        files: [
            { name: `${stem(f.name)}-rows-${start + 1}-${start + rows.length}.csv`, bytes: new TextEncoder().encode(rowsToCsv(columns, rows)), mime: "text/csv" },
            { name: `${stem(f.name)}-rows-${start + 1}-${start + rows.length}.json`, bytes: new TextEncoder().encode(json), mime: "application/json" },
        ],
    };
}
