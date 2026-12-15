import { strFromU8, unzipSync } from "fflate";

/** Thrown when the input cannot be read as a Word document. */
export class DocxError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "DocxError";
    }
}

interface ListInfo {
    ordered: boolean;
}

interface DocxParts {
    document: string;
    rels: Map<string, string>;
    numbering: Map<string, Map<number, ListInfo>>;
}

const XML_ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };

function decodeXml(value: string): string {
    return value.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (match, entity: string) => {
        if (entity[0] === "#") {
            const code = entity[1] === "x" || entity[1] === "X" ? parseInt(entity.slice(2), 16) : parseInt(entity.slice(1), 10);
            return Number.isFinite(code) ? String.fromCodePoint(code) : match;
        }
        return XML_ENTITIES[entity.toLowerCase()] ?? match;
    });
}

function attr(tag: string, name: string): string | undefined {
    const match = new RegExp(`\\b${name}="([^"]*)"`).exec(tag);
    return match ? decodeXml(match[1]) : undefined;
}

/** Reads a w:b / w:i style toggle, which is on unless w:val is false/0/off. */
function toggleOn(rPr: string, name: string): boolean {
    const match = new RegExp(`<w:${name}(\\s[^>]*)?/?>`).exec(rPr);
    if (!match) return false;
    const value = attr(match[0], "w:val");
    return value === undefined || !/^(false|0|off|none)$/i.test(value);
}

function readParts(bytes: Uint8Array): DocxParts {
    let files: Record<string, Uint8Array>;
    try {
        files = unzipSync(bytes);
    } catch {
        throw new DocxError("This file is not a valid .docx document.");
    }
    const documentBytes = files["word/document.xml"];
    if (!documentBytes) throw new DocxError("This file is not a valid .docx document (word/document.xml is missing).");

    const rels = new Map<string, string>();
    const relsBytes = files["word/_rels/document.xml.rels"];
    if (relsBytes) {
        for (const tag of strFromU8(relsBytes).match(/<Relationship\b[^>]*>/g) ?? []) {
            const id = attr(tag, "Id");
            const target = attr(tag, "Target");
            if (id && target && /hyperlink/i.test(attr(tag, "Type") ?? "")) rels.set(id, target);
        }
    }

    const numbering = new Map<string, Map<number, ListInfo>>();
    const numberingBytes = files["word/numbering.xml"];
    if (numberingBytes) {
        const xml = strFromU8(numberingBytes);
        const abstract = new Map<string, Map<number, ListInfo>>();
        for (const block of xml.match(/<w:abstractNum\b[\s\S]*?<\/w:abstractNum>/g) ?? []) {
            const id = attr(block, "w:abstractNumId");
            if (!id) continue;
            const levels = new Map<number, ListInfo>();
            for (const lvl of block.match(/<w:lvl\b[\s\S]*?<\/w:lvl>/g) ?? []) {
                const level = Number(attr(lvl, "w:ilvl") ?? "0");
                const fmt = /<w:numFmt\b[^>]*>/.exec(lvl);
                const format = fmt ? attr(fmt[0], "w:val") ?? "bullet" : "bullet";
                levels.set(level, { ordered: format !== "bullet" && format !== "none" });
            }
            abstract.set(id, levels);
        }
        for (const block of xml.match(/<w:num\b[\s\S]*?<\/w:num>/g) ?? []) {
            const numId = attr(block, "w:numId");
            const ref = /<w:abstractNumId\b[^>]*>/.exec(block);
            const abstractId = ref ? attr(ref[0], "w:val") : undefined;
            if (numId && abstractId && abstract.has(abstractId)) numbering.set(numId, abstract.get(abstractId)!);
        }
    }

    return { document: strFromU8(documentBytes), rels, numbering };
}

function escapeMarkdown(text: string): string {
    return text.replace(/([\\`*_[\]])/g, "\\$1");
}

function runText(run: string): string {
    let out = "";
    for (const token of run.match(/<w:t\b[^>]*>[\s\S]*?<\/w:t>|<w:t\b[^>]*\/>|<w:tab\b[^>]*\/>|<w:br\b[^>]*\/>|<w:cr\b[^>]*\/>|<w:noBreakHyphen\b[^>]*\/>/g) ?? []) {
        if (token.startsWith("<w:tab")) out += "\t";
        else if (token.startsWith("<w:br") || token.startsWith("<w:cr")) out += "\n";
        else if (token.startsWith("<w:noBreakHyphen")) out += "-";
        else out += decodeXml(token.replace(/^<w:t\b[^>]*>/, "").replace(/<\/w:t>$/, "").replace(/^<w:t\b[^>]*\/>$/, ""));
    }
    return out;
}

function formatRun(run: string): string {
    const text = runText(run);
    if (!text) return "";
    const rPr = /<w:rPr>[\s\S]*?<\/w:rPr>/.exec(run)?.[0] ?? "";
    const bold = toggleOn(rPr, "b");
    const italic = toggleOn(rPr, "i");
    const strike = toggleOn(rPr, "strike");
    const code = /<w:rFonts\b[^>]*(Courier|Consolas|Mono)/i.test(rPr);
    if (code) return `\`${text}\``;
    const body = escapeMarkdown(text);
    if (!body.trim()) return body;
    const lead = body.match(/^\s*/)![0];
    const trail = body.match(/\s*$/)![0];
    let core = body.trim();
    if (strike) core = `~~${core}~~`;
    if (bold && italic) core = `***${core}***`;
    else if (bold) core = `**${core}**`;
    else if (italic) core = `*${core}*`;
    return `${lead}${core}${trail}`;
}

function paragraphInline(paragraph: string, rels: Map<string, string>): string {
    let out = "";
    const pattern = /<w:hyperlink\b[^>]*>[\s\S]*?<\/w:hyperlink>|<w:r\b[^>]*>[\s\S]*?<\/w:r>/g;
    for (const piece of paragraph.match(pattern) ?? []) {
        if (piece.startsWith("<w:hyperlink")) {
            const open = /^<w:hyperlink\b[^>]*>/.exec(piece)![0];
            const id = attr(open, "r:id");
            const anchor = attr(open, "w:anchor");
            const href = id ? rels.get(id) : anchor ? `#${anchor}` : undefined;
            const label = (piece.match(/<w:r\b[^>]*>[\s\S]*?<\/w:r>/g) ?? []).map(runText).join("");
            out += href && label ? `[${escapeMarkdown(label)}](${href})` : escapeMarkdown(label);
        } else {
            out += formatRun(piece);
        }
    }
    // Adjacent bold runs ("**a****b**") read as one bold span.
    return out.replace(/\*\*\*\*/g, "");
}

function headingLevel(pPr: string): number {
    const style = /<w:pStyle\b[^>]*>/.exec(pPr);
    const name = style ? attr(style[0], "w:val") ?? "" : "";
    if (/^title$/i.test(name)) return 1;
    const match = /^heading\s*([1-6])$/i.exec(name);
    if (match) return Number(match[1]);
    const outline = /<w:outlineLvl\b[^>]*>/.exec(pPr);
    if (outline) {
        const level = Number(attr(outline[0], "w:val"));
        if (level >= 0 && level <= 5) return level + 1;
    }
    return 0;
}

function convertParagraph(paragraph: string, parts: DocxParts, counters: Map<string, number>): string | null {
    const pPr = /<w:pPr>[\s\S]*?<\/w:pPr>/.exec(paragraph)?.[0] ?? "";
    const text = paragraphInline(paragraph, parts.rels).replace(/[ \t]+$/gm, "");
    const level = headingLevel(pPr);
    if (level) {
        const plain = text.replace(/\n+/g, " ").trim();
        return plain ? `${"#".repeat(level)} ${plain.replace(/^\*\*(.*)\*\*$/, "$1")}` : null;
    }

    const numPr = /<w:numPr>[\s\S]*?<\/w:numPr>/.exec(pPr)?.[0];
    if (numPr) {
        const numIdTag = /<w:numId\b[^>]*>/.exec(numPr);
        const ilvlTag = /<w:ilvl\b[^>]*>/.exec(numPr);
        const numId = numIdTag ? attr(numIdTag[0], "w:val") ?? "0" : "0";
        const depth = ilvlTag ? Number(attr(ilvlTag[0], "w:val") ?? "0") : 0;
        if (numId !== "0" && text.trim()) {
            const ordered = parts.numbering.get(numId)?.get(depth)?.ordered ?? false;
            const key = `${numId}:${depth}`;
            const next = (counters.get(key) ?? 0) + 1;
            counters.set(key, next);
            for (const other of [...counters.keys()]) {
                const [id, d] = other.split(":");
                if (id === numId && Number(d) > depth) counters.delete(other);
            }
            return `${"  ".repeat(depth)}${ordered ? `${next}.` : "-"} ${text.trim().replace(/\n/g, " ")}`;
        }
    }

    const quote = /<w:pStyle\b[^>]*w:val="(Quote|IntenseQuote)"/i.test(pPr);
    if (!text.trim()) return null;
    const body = text.trim().replace(/\n/g, "  \n");
    return quote ? body.split("\n").map((line) => `> ${line}`).join("\n") : body;
}

function convertTable(table: string, parts: DocxParts): string {
    const rows = (table.match(/<w:tr\b[\s\S]*?<\/w:tr>/g) ?? []).map((row) =>
        (row.match(/<w:tc\b[\s\S]*?<\/w:tc>/g) ?? []).map((cell) =>
            (cell.match(/<w:p\b[\s\S]*?<\/w:p>/g) ?? [])
                .map((p) => paragraphInline(p, parts.rels).trim())
                .filter(Boolean)
                .join("<br>")
                .replace(/\|/g, "\\|")
                .replace(/\n/g, "<br>"),
        ),
    );
    if (!rows.length) return "";
    const width = Math.max(...rows.map((row) => row.length));
    const pad = (row: string[]) => [...row, ...Array(width - row.length).fill("")];
    const lines = [`| ${pad(rows[0]).join(" | ")} |`, `| ${Array(width).fill("---").join(" | ")} |`];
    for (const row of rows.slice(1)) lines.push(`| ${pad(row).join(" | ")} |`);
    return lines.join("\n");
}

/** Converts the bytes of a .docx file to Markdown. Runs without a DOM. */
export function docxBytesToMarkdown(bytes: Uint8Array): string {
    if (!(bytes instanceof Uint8Array) || bytes.length === 0) throw new DocxError("Choose a .docx file to convert.");
    const parts = readParts(bytes);
    const body = /<w:body\b[^>]*>([\s\S]*)<\/w:body>/.exec(parts.document)?.[1];
    if (body === undefined) throw new DocxError("This file is not a valid .docx document (no document body).");

    const blocks: { text: string; list: boolean }[] = [];
    const counters = new Map<string, number>();
    for (const block of body.match(/<w:tbl\b[\s\S]*?<\/w:tbl>|<w:p\b[^>]*\/>|<w:p\b[^>]*>[\s\S]*?<\/w:p>/g) ?? []) {
        if (block.startsWith("<w:tbl")) {
            counters.clear();
            const table = convertTable(block, parts);
            if (table) blocks.push({ text: table, list: false });
            continue;
        }
        const isList = /<w:numPr>/.test(block);
        if (!isList) counters.clear();
        const text = convertParagraph(block, parts, counters);
        if (text) blocks.push({ text, list: isList });
    }

    let markdown = "";
    blocks.forEach((block, index) => {
        if (index > 0) markdown += block.list && blocks[index - 1].list ? "\n" : "\n\n";
        markdown += block.text;
    });
    if (!markdown.trim()) throw new DocxError("This document has no text to convert.");
    return `${markdown.trim()}\n`;
}

/** Output file name for a converted document: report.docx -> report.md */
export function markdownFileName(name: string): string {
    const base = name.replace(/\.[^./\\]+$/, "") || "document";
    return `${base}.md`;
}
