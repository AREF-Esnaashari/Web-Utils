import { strFromU8, strToU8, unzipSync, zipSync } from "fflate";
import { parseCsv, stringifyCsv } from "@/lib/csv";

export interface WorkbookSheet {
    name: string;
    rows: string[][];
}

function xmlEscape(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function xmlUnescape(value: string): string {
    return value
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'")
        .replace(/&amp;/g, "&");
}

export function columnName(index: number): string {
    if (index < 0) throw new Error("Column index must be zero or greater.");
    let n = index + 1;
    let name = "";
    while (n > 0) {
        const rem = (n - 1) % 26;
        name = String.fromCharCode(65 + rem) + name;
        n = Math.floor((n - 1) / 26);
    }
    return name;
}

export function columnIndex(name: string): number {
    let n = 0;
    for (const char of name.toUpperCase()) {
        if (char < "A" || char > "Z") throw new Error("That is not a column name.");
        n = n * 26 + (char.charCodeAt(0) - 64);
    }
    return n - 1;
}

function cellXml(row: number, col: number, value: string): string {
    const ref = `${columnName(col)}${row}`;
    return `<c r="${ref}" t="inlineStr"><is><t xml:space="preserve">${xmlEscape(value)}</t></is></c>`;
}

function sheetXml(rows: string[][]): string {
    const body = rows
        .map((row, rowIndex) => {
            const r = rowIndex + 1;
            const cells = row.map((value, col) => cellXml(r, col, value)).join("");
            return `<row r="${r}">${cells}</row>`;
        })
        .join("");
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>${body}</sheetData></worksheet>`;
}

export function sheetsToXlsx(sheets: WorkbookSheet[]): Uint8Array {
    if (sheets.length < 1) throw new Error("Add at least one sheet.");
    const files: Record<string, Uint8Array> = {
        "[Content_Types].xml": strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}
</Types>`),
        "_rels/.rels": strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`),
        "xl/workbook.xml": strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<sheets>${sheets
            .map(
                (sheet, i) =>
                    `<sheet name="${xmlEscape(sheet.name || `Sheet${i + 1}`)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`,
            )
            .join("")}</sheets>
</workbook>`),
        "xl/_rels/workbook.xml.rels": strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
${sheets
    .map(
        (_, i) =>
            `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`,
    )
    .join("")}
</Relationships>`),
    };
    sheets.forEach((sheet, i) => {
        files[`xl/worksheets/sheet${i + 1}.xml`] = strToU8(sheetXml(sheet.rows));
    });
    return zipSync(files, { level: 6 });
}

export function csvToXlsx(csv: string, sheetName = "Sheet1"): Uint8Array {
    return sheetsToXlsx([{ name: sheetName, rows: parseCsv(csv) }]);
}

function parseSharedStrings(xml: string): string[] {
    const out: string[] = [];
    const items = xml.matchAll(/<si\b[^>]*>([\s\S]*?)<\/si>/g);
    for (const item of items) {
        const texts = [...item[1].matchAll(/<t\b[^>]*>([\s\S]*?)<\/t>/g)].map((match) => xmlUnescape(match[1]));
        out.push(texts.join(""));
    }
    return out;
}

function parseSheet(xml: string, shared: string[]): string[][] {
    const rows: string[][] = [];
    for (const rowMatch of xml.matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>/g)) {
        const cells: string[] = [];
        for (const cellMatch of rowMatch[1].matchAll(/<c\b([^>]*)>([\s\S]*?)<\/c>/g)) {
            const attrs = cellMatch[1];
            const body = cellMatch[2];
            const ref = attrs.match(/\br="([A-Z]+)(\d+)"/);
            const type = attrs.match(/\bt="([^"]+)"/)?.[1] ?? "";
            const col = ref ? columnIndex(ref[1]) : cells.length;
            let value = "";
            if (type === "inlineStr") {
                value = [...body.matchAll(/<t\b[^>]*>([\s\S]*?)<\/t>/g)].map((match) => xmlUnescape(match[1])).join("");
            } else if (type === "s") {
                const index = Number((body.match(/<v\b[^>]*>([\s\S]*?)<\/v>/) ?? [])[1]);
                value = Number.isInteger(index) ? (shared[index] ?? "") : "";
            } else {
                value = xmlUnescape((body.match(/<v\b[^>]*>([\s\S]*?)<\/v>/) ?? [])[1] ?? "");
            }
            cells[col] = value;
        }
        for (let i = 0; i < cells.length; i += 1) if (cells[i] === undefined) cells[i] = "";
        rows.push(cells);
    }
    return rows;
}

export function xlsxToSheets(bytes: Uint8Array): WorkbookSheet[] {
    const files = unzipSync(bytes);
    const names = Object.keys(files);
    const workbook = names.find((name) => name.replace(/\\/g, "/").endsWith("xl/workbook.xml"));
    if (!workbook) throw new Error("That file is not a spreadsheet workbook.");
    const sharedFile = names.find((name) => name.replace(/\\/g, "/").endsWith("xl/sharedStrings.xml"));
    const shared = sharedFile ? parseSharedStrings(strFromU8(files[sharedFile])) : [];
    const bookXml = strFromU8(files[workbook]);
    const sheetNames = [...bookXml.matchAll(/<sheet\b[^>]*name="([^"]+)"/g)].map((match) => xmlUnescape(match[1]));
    const worksheets = names
        .filter((name) => /xl\/worksheets\/sheet\d+\.xml$/i.test(name.replace(/\\/g, "/")))
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    if (worksheets.length === 0) throw new Error("That workbook has no sheets.");
    return worksheets.map((path, index) => ({
        name: sheetNames[index] || `Sheet${index + 1}`,
        rows: parseSheet(strFromU8(files[path]), shared),
    }));
}

export function sheetToCsv(sheet: WorkbookSheet): string {
    return stringifyCsv(sheet.rows);
}
