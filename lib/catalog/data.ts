import { parseCsv, stringifyCsv } from "@/lib/csv";
import { csvToXlsx, sheetToCsv, xlsxToSheets } from "@/lib/xlsx-ops";
import { CatalogRunInput, CatalogRunResult, bytesOf, has } from "@/lib/catalog/shared";
export async function runData(slug: string, input: CatalogRunInput): Promise<CatalogRunResult> {
    if (has(slug, "mock-csv") || (has(slug, "csv") && has(slug, "generator") && !input.files.length && !input.text.trim())) {
        const rows = Math.min(50, Math.max(1, Number(input.fields.a || 5)));
        const cols = Math.min(12, Math.max(1, Number(input.fields.b || 3)));
        const header = Array.from({ length: cols }, (_, index) => `col_${index + 1}`);
        const body = Array.from({ length: rows }, (_, row) => header.map((_, col) => `${row + 1}-${col + 1}`));
        const csv = stringifyCsv([header, ...body]);
        return { text: csv };
    }
    if (has(slug, "mock-json") || (has(slug, "json") && has(slug, "generator") && !input.files.length && !input.text.trim())) {
        const rows = Math.min(50, Math.max(1, Number(input.fields.a || 5)));
        const data = Array.from({ length: rows }, (_, index) => ({ id: index + 1, name: `item-${index + 1}` }));
        return { text: JSON.stringify(data, null, 2) };
    }
    if (!input.files.length && !input.text.trim()) throw new Error("Add a table, CSV or JSON first.");
    const raw = input.files.length ? new TextDecoder().decode(await bytesOf(input.files[0])) : input.text;
    if (has(slug, "xlsx-to-csv") && input.files[0]) {
        const sheets = await xlsxToSheets(await bytesOf(input.files[0]));
        const csv = sheetToCsv(sheets[0] ?? { name: "Sheet", rows: [] });
        return { text: csv, files: [ { name: "sheet.csv", bytes: new TextEncoder().encode(csv), mime: "text/csv" } ] };
    }
    if (has(slug, "csv-to-xlsx")) {
        const bytes = csvToXlsx(raw);
        return { files: [{ name: "sheet.xlsx", bytes, mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }] };
    }
    if (has(slug, "json-to-csv") || (has(slug, "csv") && raw.trim().startsWith("["))) {
        const rows = jsonToRows(raw);
        const csv = stringifyCsv(rows);
        return { text: csv };
    }
    if (has(slug, "csv-to-json", "csv-json")) {
        const rows = parseCsv(raw);
        const header = rows[0] ?? [];
        const data = rows.slice(1).map((row) => Object.fromEntries(header.map((key, index) => [key, row[index] ?? ""])));
        return { text: JSON.stringify(data, null, 2) };
    }
    if (has(slug, "sort")) {
        const rows = parseCsv(raw);
        const header = rows[0] ?? [];
        const body = rows.slice(1).sort((left, right) => (left[0] ?? "").localeCompare(right[0] ?? ""));
        return { text: stringifyCsv([header, ...body]) };
    }
    if (raw.trim().startsWith("{") || raw.trim().startsWith("[")) {
        return { text: JSON.stringify(JSON.parse(raw), null, 2) };
    }
    const rows = parseCsv(raw);
    return { text: `${rows.length} rows, ${rows[0]?.length ?? 0} columns\n${stringifyCsv(rows.slice(0, 30))}` };
}

function jsonToRows(raw: string): string[][] {
    const data = JSON.parse(raw);
    const records = Array.isArray(data) ? data : [data];
    const keys = [...new Set(records.flatMap((row) => (row && typeof row === "object" ? Object.keys(row) : [])))];
    return [keys, ...records.map((row) => keys.map((key) => String((row as Record<string, unknown>)?.[key] ?? "")))];
}