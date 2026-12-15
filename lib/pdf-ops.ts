import { PDFDocument, StandardFonts, decodePDFRawStream, degrees, PDFName, type PDFPage } from "pdf-lib";
import type { PdfPageBox } from "@/lib/page-boxes";

type PdfBytes = ArrayBuffer | Uint8Array;

export async function mergePdfs(files: PdfBytes[]): Promise<Uint8Array> {
    if (files.length < 1) throw new Error("Add at least one PDF.");
    const out = await PDFDocument.create();
    for (const file of files) {
        const src = await PDFDocument.load(file);
        const copied = await out.copyPages(src, src.getPageIndices());
        for (const page of copied) out.addPage(page);
    }
    return out.save();
}

export async function splitPdf(file: PdfBytes): Promise<{ name: string; bytes: Uint8Array }[]> {
    const src = await PDFDocument.load(file);
    const indices = src.getPageIndices();
    if (indices.length === 0) throw new Error("This PDF has no pages.");
    const parts: { name: string; bytes: Uint8Array }[] = [];
    for (const index of indices) {
        const out = await PDFDocument.create();
        const [page] = await out.copyPages(src, [index]);
        out.addPage(page);
        parts.push({ name: `page-${index + 1}.pdf`, bytes: await out.save() });
    }
    return parts;
}

export async function rotatePdf(file: PdfBytes, angle: 90 | 180 | 270): Promise<Uint8Array> {
    const doc = await PDFDocument.load(file);
    for (const page of doc.getPages()) {
        const current = page.getRotation().angle;
        page.setRotation(degrees((current + angle) % 360));
    }
    return doc.save();
}

export async function imagesToPdf(images: { bytes: PdfBytes; type: string }[]): Promise<Uint8Array> {
    if (images.length < 1) throw new Error("Add at least one image.");
    const out = await PDFDocument.create();
    for (const image of images) {
        const type = image.type.toLowerCase();
        const embedded =
            type.includes("png")
                ? await out.embedPng(image.bytes)
                : await out.embedJpg(image.bytes);
        const page = out.addPage([embedded.width, embedded.height]);
        page.drawImage(embedded, { x: 0, y: 0, width: embedded.width, height: embedded.height });
    }
    return out.save();
}

export async function tableToPdf(rows: string[][], title = "Sheet"): Promise<Uint8Array> {
    if (rows.length < 1) throw new Error("Add at least one row.");
    const doc = await PDFDocument.create();
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const pageWidth = 595.28;
    const pageHeight = 841.89;
    const margin = 36;
    const fontSize = 9;
    const lineHeight = 12;
    const cols = Math.max(...rows.map((row) => row.length), 1);
    const colWidth = (pageWidth - margin * 2) / cols;
    let page = doc.addPage([pageWidth, pageHeight]);
    let y = pageHeight - margin;
    page.drawText(title.slice(0, 80), { x: margin, y, size: 12, font });
    y -= 18;

    for (const row of rows) {
        if (y < margin + lineHeight) {
            page = doc.addPage([pageWidth, pageHeight]);
            y = pageHeight - margin;
        }
        for (let col = 0; col < cols; col += 1) {
            const text = (row[col] ?? "").replace(/\s+/g, " ").slice(0, 40);
            page.drawText(text, {
                x: margin + col * colWidth,
                y,
                size: fontSize,
                font,
                maxWidth: colWidth - 4,
            });
        }
        y -= lineHeight;
    }
    return doc.save();
}

export async function inspectPdf(file: PdfBytes): Promise<string> {
    const doc = await PDFDocument.load(file);
    const pages = doc.getPages();
    const lines = [
        `Pages: ${pages.length}`,
        `Title: ${doc.getTitle() || "—"}`,
        `Author: ${doc.getAuthor() || "—"}`,
        `Producer: ${doc.getProducer() || "—"}`,
    ];
    pages.slice(0, 20).forEach((page, index) => {
        const { width, height } = page.getSize();
        lines.push(`Page ${index + 1}: ${width.toFixed(1)} × ${height.toFixed(1)} pt`);
    });
    if (pages.length > 20) lines.push(`…and ${pages.length - 20} more pages`);
    return lines.join("\n");
}

const PT_TO_MM = 25.4 / 72;

function roundTo(value: number, digits = 2): number {
    const factor = 10 ** digits;
    return Math.round(value * factor) / factor;
}

export async function pdfPageBoxes(file: PdfBytes): Promise<PdfPageBox[]> {
    let pages: PDFPage[];
    try {
        const doc = await PDFDocument.load(file);
        pages = doc.getPages();
    } catch {
        throw new Error("Could not read this PDF. It may be corrupt, encrypted or not a PDF file.");
    }
    if (pages.length === 0) throw new Error("This PDF has no pages.");
    return pages.map((page, index) => {
        const { width, height } = page.getSize();
        const rotation = ((page.getRotation().angle % 360) + 360) % 360;
        return {
            page: index + 1,
            widthPt: roundTo(width),
            heightPt: roundTo(height),
            widthMm: roundTo(width * PT_TO_MM),
            heightMm: roundTo(height * PT_TO_MM),
            rotation,
        };
    });
}

export async function reversePdf(file: PdfBytes): Promise<Uint8Array> {
    const src = await PDFDocument.load(file);
    const out = await PDFDocument.create();
    const indices = src.getPageIndices().slice().reverse();
    const copied = await out.copyPages(src, indices);
    copied.forEach((page) => out.addPage(page));
    return out.save();
}

export async function extractPdfPages(file: PdfBytes, start = 1, end?: number): Promise<Uint8Array> {
    const src = await PDFDocument.load(file);
    const last = src.getPageCount();
    const from = Math.max(1, start);
    const to = Math.min(last, end ?? last);
    if (from > to) throw new Error("Page range is empty.");
    const out = await PDFDocument.create();
    const copied = await out.copyPages(
        src,
        Array.from({ length: to - from + 1 }, (_, index) => from - 1 + index),
    );
    copied.forEach((page) => out.addPage(page));
    return out.save();
}

export async function watermarkPdf(file: PdfBytes, text: string): Promise<Uint8Array> {
    const doc = await PDFDocument.load(file);
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const mark = text.trim() || "Web Utils";
    for (const page of doc.getPages()) {
        const { width, height } = page.getSize();
        page.drawText(mark, {
            x: width / 2 - Math.min(width * 0.4, mark.length * 6),
            y: height / 2,
            size: 24,
            font,
            opacity: 0.18,
        });
    }
    return doc.save();
}

export async function numberPdfPages(file: PdfBytes): Promise<Uint8Array> {
    const doc = await PDFDocument.load(file);
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const pages = doc.getPages();
    pages.forEach((page, index) => {
        const { width } = page.getSize();
        const label = `${index + 1} / ${pages.length}`;
        page.drawText(label, { x: width / 2 - 12, y: 18, size: 10, font, opacity: 0.8 });
    });
    return doc.save();
}

export async function textToPdf(text: string, title = "Document"): Promise<Uint8Array> {
    const doc = await PDFDocument.create();
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const pageWidth = 595.28;
    const pageHeight = 841.89;
    const margin = 48;
    const fontSize = 11;
    const lineHeight = 14;
    const maxWidth = pageWidth - margin * 2;
    const words = text.replace(/\r\n/g, "\n").split(/(\s+)/);
    let page = doc.addPage([pageWidth, pageHeight]);
    let y = pageHeight - margin;
    page.drawText(title.slice(0, 80), { x: margin, y, size: 14, font });
    y -= 24;
    let line = "";
    const flush = () => {
        if (!line) return;
        if (y < margin + lineHeight) {
            page = doc.addPage([pageWidth, pageHeight]);
            y = pageHeight - margin;
        }
        page.drawText(line, { x: margin, y, size: fontSize, font, maxWidth });
        y -= lineHeight;
        line = "";
    };
    for (const word of words) {
        if (word === "\n") {
            flush();
            continue;
        }
        const next = line + word;
        if (font.widthOfTextAtSize(next, fontSize) > maxWidth) flush();
        line += word;
    }
    flush();
    return doc.save();
}

export async function resavePdf(file: PdfBytes): Promise<Uint8Array> {
    const doc = await PDFDocument.load(file);
    doc.setProducer("Web Utils");
    return doc.save({ useObjectStreams: true });
}

export async function stripPdfMetadata(file: PdfBytes): Promise<Uint8Array> {
    const doc = await PDFDocument.load(file);
    doc.setTitle("");
    doc.setAuthor("");
    doc.setSubject("");
    doc.setKeywords([]);
    doc.setProducer("Web Utils");
    doc.setCreator("");
    return doc.save();
}

type ContentToken =
    | { kind: "string"; value: string }
    | { kind: "array"; parts: Array<{ text: string } | { adjust: number }> }
    | { kind: "other"; value: string }
    | { kind: "operator"; value: string };

const CONTENT_DELIMITERS = new Set(["(", ")", "<", ">", "[", "]", "{", "}", "/", "%"]);

function decodePdfBytes(bytes: Uint8Array): string {
    let out = "";
    for (const byte of bytes) out += String.fromCharCode(byte);
    return out;
}

function decodeHexString(hex: string): string {
    const clean = hex.replace(/\s+/g, "");
    const padded = clean.length % 2 ? `${clean}0` : clean;
    const bytes = new Uint8Array(padded.length / 2);
    for (let i = 0; i < bytes.length; i += 1) {
        bytes[i] = Number.parseInt(padded.slice(i * 2, i * 2 + 2), 16) || 0;
    }
    if (bytes[0] === 0xfe && bytes[1] === 0xff) {
        let out = "";
        for (let i = 2; i + 1 < bytes.length; i += 2) {
            out += String.fromCharCode((bytes[i] << 8) | bytes[i + 1]);
        }
        return out;
    }
    return decodePdfBytes(bytes);
}

function tokenizeContentStream(content: string): ContentToken[] {
    const tokens: ContentToken[] = [];
    let i = 0;
    const isSpace = (ch: string) => ch === " " || ch === "\t" || ch === "\n" || ch === "\r" || ch === "\f" || ch === "\0";

    const skipComment = () => {
        while (i < content.length && content[i] !== "\n" && content[i] !== "\r") i += 1;
    };

    const parseLiteralString = (): string => {
        i += 1;
        let depth = 1;
        let value = "";
        while (i < content.length && depth > 0) {
            const ch = content[i];
            i += 1;
            if (ch === "\\") {
                if (i >= content.length) break;
                const esc = content[i];
                i += 1;
                if (esc === "n") value += "\n";
                else if (esc === "r") value += "\r";
                else if (esc === "t") value += "\t";
                else if (esc === "b") value += "\b";
                else if (esc === "f") value += "\f";
                else if (esc === "(" || esc === ")" || esc === "\\") value += esc;
                else if (esc === "\r") {
                    if (content[i] === "\n") i += 1;
                } else if (esc === "\n") {
                    // Line continuation: contributes nothing.
                } else if (esc >= "0" && esc <= "7") {
                    let octal = esc;
                    while (octal.length < 3 && i < content.length && content[i] >= "0" && content[i] <= "7") {
                        octal += content[i];
                        i += 1;
                    }
                    value += String.fromCharCode(Number.parseInt(octal, 8) & 0xff);
                } else {
                    value += esc;
                }
            } else if (ch === "(") {
                depth += 1;
                value += ch;
            } else if (ch === ")") {
                depth -= 1;
                if (depth > 0) value += ch;
            } else {
                value += ch;
            }
        }
        return value;
    };

    const parseHexString = (): string => {
        i += 1;
        const start = i;
        while (i < content.length && content[i] !== ">") i += 1;
        const hex = content.slice(start, i);
        if (i < content.length) i += 1;
        return decodeHexString(hex);
    };

    const readBareWord = (): string => {
        const start = i;
        while (i < content.length && !isSpace(content[i]) && !CONTENT_DELIMITERS.has(content[i])) i += 1;
        return content.slice(start, i);
    };

    while (i < content.length) {
        const ch = content[i];
        if (isSpace(ch)) {
            i += 1;
            continue;
        }
        if (ch === "%") {
            skipComment();
            continue;
        }
        if (ch === "(") {
            tokens.push({ kind: "string", value: parseLiteralString() });
            continue;
        }
        if (ch === "<") {
            if (content[i + 1] === "<") {
                tokens.push({ kind: "other", value: "<<" });
                i += 2;
            } else {
                tokens.push({ kind: "string", value: parseHexString() });
            }
            continue;
        }
        if (ch === ">") {
            if (content[i + 1] === ">") {
                tokens.push({ kind: "other", value: ">>" });
                i += 2;
            } else {
                i += 1;
            }
            continue;
        }
        if (ch === "[") {
            i += 1;
            const parts: Array<{ text: string } | { adjust: number }> = [];
            while (i < content.length && content[i] !== "]") {
                const inner = content[i];
                if (isSpace(inner)) {
                    i += 1;
                    continue;
                }
                if (inner === "%") {
                    skipComment();
                    continue;
                }
                if (inner === "(") {
                    parts.push({ text: parseLiteralString() });
                    continue;
                }
                if (inner === "<" && content[i + 1] !== "<") {
                    parts.push({ text: parseHexString() });
                    continue;
                }
                const word = readBareWord();
                if (!word) {
                    i += 1;
                    continue;
                }
                const adjust = Number(word);
                if (Number.isFinite(adjust) && /^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(word)) {
                    parts.push({ adjust });
                }
            }
            if (i < content.length) i += 1;
            tokens.push({ kind: "array", parts });
            continue;
        }
        if (ch === "]") {
            i += 1;
            continue;
        }
        if (ch === "/") {
            i += 1;
            tokens.push({ kind: "other", value: `/${readBareWord()}` });
            continue;
        }
        const word = readBareWord();
        if (!word) {
            i += 1;
            continue;
        }
        if (/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(word) || word === "true" || word === "false" || word === "null") {
            tokens.push({ kind: "other", value: word });
        } else {
            tokens.push({ kind: "operator", value: word });
        }
    }
    return tokens;
}

function lastStringOperand(operands: ContentToken[]): string {
    for (let index = operands.length - 1; index >= 0; index -= 1) {
        const operand = operands[index];
        if (operand.kind === "string") return operand.value;
    }
    return "";
}

function lastArrayOperand(operands: ContentToken[]): Extract<ContentToken, { kind: "array" }> | undefined {
    for (let index = operands.length - 1; index >= 0; index -= 1) {
        const operand = operands[index];
        if (operand.kind === "array") return operand;
    }
    return undefined;
}

function numericOperands(operands: ContentToken[]): number[] {
    const numbers: number[] = [];
    for (const operand of operands) {
        if (operand.kind === "other") {
            const value = Number(operand.value);
            if (Number.isFinite(value)) numbers.push(value);
        }
    }
    return numbers;
}

function extractTextFromContentStream(content: string): string {
    const tokens = tokenizeContentStream(content);
    let text = "";
    let operands: ContentToken[] = [];
    const endLine = () => {
        if (text && !text.endsWith("\n")) text += "\n";
    };

    for (const token of tokens) {
        if (token.kind !== "operator") {
            operands.push(token);
            continue;
        }
        switch (token.value) {
            case "Tj":
                text += lastStringOperand(operands);
                break;
            case "TJ": {
                const array = lastArrayOperand(operands);
                if (array) {
                    for (const part of array.parts) {
                        if ("text" in part) {
                            text += part.text;
                        } else if (part.adjust <= -200 && text && !/[\s\n]$/.test(text)) {
                            text += " ";
                        }
                    }
                }
                break;
            }
            case "'":
            case '"':
                endLine();
                text += lastStringOperand(operands);
                break;
            case "Td":
            case "TD": {
                const numbers = numericOperands(operands);
                if ((numbers[numbers.length - 1] ?? 0) !== 0) endLine();
                break;
            }
            case "Tm":
            case "T*":
            case "ET":
                endLine();
                break;
            default:
                break;
        }
        operands = [];
    }

    return text
        .split("\n")
        .map((line) => line.trimEnd())
        .join("\n")
        .trim();
}

interface PdfStreamLike {
    decodeText?: () => string;
    decode?: () => Uint8Array;
    decodeContents?: () => Uint8Array;
    getContents?: () => Uint8Array;
    asStream?: () => unknown;
}

interface PdfArrayLike {
    asArray?: () => unknown;
    size?: () => number;
    get?: (index: number) => unknown;
}

interface PdfPageNodeLike {
    Contents?: () => unknown;
    lookup?: (name: ReturnType<typeof PDFName.of>) => unknown;
    get?: (name: ReturnType<typeof PDFName.of>) => unknown;
}

function decodeStreamText(stream: unknown): string {
    if (!stream || typeof stream !== "object") return "";
    const like = stream as PdfStreamLike;
    let target: unknown = stream;
    // Call pdf-lib methods on their object: an extracted method loses
    // its `this` receiver and throws instead of decoding the stream.
    if (typeof like.asStream === "function") {
        try {
            const cast = like.asStream();
            if (cast && typeof cast === "object") target = cast;
        } catch {
            // Not a stream object; keep the original value.
        }
    }
    const targetLike = target as PdfStreamLike;
    const tryBytes = (read: () => Uint8Array): string | null => {
        try {
            const decoded = read();
            return decoded && decoded.length ? decodePdfBytes(decoded) : null;
        } catch {
            return null;
        }
    };
    // Prefer accessors that apply the stream Filter (e.g. FlateDecode).
    // getContents() alone returns the still-compressed bytes for raw
    // streams, so it is kept as the last resort for decoded streams.
    if (typeof targetLike.decodeContents === "function") {
        const text = tryBytes(() => targetLike.decodeContents!());
        if (text !== null) return text;
    }
    if (typeof decodePDFRawStream === "function") {
        // decodePDFRawStream returns a decoded stream object (e.g. FlateStream) with decode()/getBytes().
        try {
            const decodedStream = decodePDFRawStream(
                target as Parameters<typeof decodePDFRawStream>[0],
            ) as unknown as PdfStreamLike & { getBytes?: () => Uint8Array };
            if (typeof decodedStream.decode === "function") {
                const text = tryBytes(() => decodedStream.decode!());
                if (text !== null) return text;
            }
            if (typeof decodedStream.getBytes === "function") {
                const text = tryBytes(() => decodedStream.getBytes!());
                if (text !== null) return text;
            }
            if (typeof decodedStream.getContents === "function") {
                const text = tryBytes(() => decodedStream.getContents!());
                if (text !== null) return text;
            }
        } catch {
            // Fall through to the remaining accessors.
        }
    }
    try {
        if (typeof targetLike.decodeText === "function") {
            const text = targetLike.decodeText();
            if (text) return text;
        }
    } catch {
        // Fall through to the remaining accessors.
    }
    if (typeof targetLike.decode === "function") {
        const text = tryBytes(() => targetLike.decode!());
        if (text !== null) return text;
    }
    if (typeof targetLike.getContents === "function") {
        const text = tryBytes(() => targetLike.getContents!());
        if (text !== null) return text;
    }
    return "";
}

function tryAsArrayElements(value: unknown): unknown[] | null {
    if (!value || typeof value !== "object") return null;
    if (Array.isArray(value)) return value;
    const like = value as PdfArrayLike;
    if (typeof like.asArray !== "function") return null;
    let result: unknown;
    try {
        // pdf-lib cast helpers belong to the matching object type only:
        // calling asArray() on a stream/dict/ref throws, so guard it.
        result = like.asArray();
    } catch {
        return null;
    }
    if (Array.isArray(result)) return result;
    if (!result || typeof result !== "object") return null;
    const arrayLike = result as PdfArrayLike;
    if (typeof arrayLike.size === "function" && typeof arrayLike.get === "function") {
        try {
            const size = arrayLike.size();
            if (Number.isFinite(size) && size >= 0) {
                const items: unknown[] = [];
                for (let index = 0; index < size; index += 1) items.push(arrayLike.get!(index));
                return items;
            }
        } catch {
            return null;
        }
    }
    const inner = (result as { array?: unknown }).array;
    if (Array.isArray(inner)) return inner;
    const sizeValue = (result as { size?: unknown }).size;
    const lengthValue = (result as { length?: unknown }).length;
    const count =
        typeof sizeValue === "number" ? sizeValue : typeof lengthValue === "number" ? lengthValue : null;
    if (count !== null && Number.isFinite(count) && count >= 0 && typeof arrayLike.get === "function") {
        try {
            const items: unknown[] = [];
            for (let index = 0; index < count; index += 1) items.push(arrayLike.get!(index));
            return items;
        } catch {
            return null;
        }
    }
    const iterable = (result as unknown as Record<symbol, unknown>)[Symbol.iterator];
    if (typeof iterable === "function") {
        try {
            return Array.from(result as unknown as Iterable<unknown>);
        } catch {
            return null;
        }
    }
    return null;
}

function collectContentStreams(doc: PDFDocument, contents: unknown): unknown[] {
    const streams: unknown[] = [];
    const context = doc.context as unknown as { lookup?: (value: unknown) => unknown };
    const resolve = (value: unknown): unknown => {
        if (!value || typeof value !== "object") return value;
        if (typeof context.lookup !== "function") return value;
        try {
            // lookup() expects a reference; for already-resolved objects
            // it may return undefined, so never lose the original value.
            return context.lookup(value) ?? value;
        } catch {
            return value;
        }
    };
    const visit = (value: unknown, seen: Set<object>): void => {
        const resolved = resolve(value);
        if (!resolved || typeof resolved !== "object") return;
        if (seen.has(resolved)) return;
        seen.add(resolved);
        const elements = tryAsArrayElements(resolved);
        if (elements) {
            for (const item of elements) visit(item, seen);
            return;
        }
        streams.push(resolved);
    };
    visit(contents, new Set<object>());
    return streams;
}

export async function extractPdfText(file: PdfBytes): Promise<string> {
    const doc = await PDFDocument.load(file);
    const textParts: string[] = [];

    for (const page of doc.getPages()) {
        const node = page.node as unknown as PdfPageNodeLike;
        let contents: unknown;
        // lookup() returns the resolved stream/array; Contents() and
        // get() return the raw entry. Try each in turn until one yields
        // a value, instead of stopping at the first method present.
        try {
            if (typeof node.lookup === "function") contents = node.lookup(PDFName.of("Contents"));
        } catch {
            contents = undefined;
        }
        if (!contents) {
            try {
                if (typeof node.Contents === "function") contents = node.Contents();
            } catch {
                contents = undefined;
            }
        }
        if (!contents) {
            try {
                if (typeof node.get === "function") contents = node.get(PDFName.of("Contents"));
            } catch {
                contents = undefined;
            }
        }
        if (!contents) continue;
        const pageText = collectContentStreams(doc, contents)
            .map((stream) => extractTextFromContentStream(decodeStreamText(stream)))
            .filter(Boolean)
            .join("\n");
        if (pageText) textParts.push(pageText);
    }

    return textParts.join("\n").trim();
}

export interface PdfPageCount {
    pageCount: number;
    fileSize: number;
}

/** Count pages in one PDF and report its size in bytes. Throws on empty or corrupt input. */
export async function countPdfPages(file: PdfBytes, fileSize?: number): Promise<PdfPageCount> {
    const size = fileSize ?? file.byteLength;
    if (!file || file.byteLength === 0) {
        throw new Error("This PDF is empty. Choose a PDF file with content.");
    }
    if (!Number.isFinite(size) || size < 0) {
        throw new Error("Could not read this PDF's size. Try the file again.");
    }
    let doc;
    try {
        doc = await PDFDocument.load(file);
    } catch {
        throw new Error("Could not read this PDF. It may be corrupt or not a real PDF — try another file.");
    }
    const pageCount = doc.getPageCount();
    if (!Number.isFinite(pageCount) || pageCount < 1) {
        throw new Error("This PDF has no pages to count.");
    }
    return { pageCount, fileSize: size };
}

/** Sum page counts and sizes for a set of counted PDFs. */
export function summarizePdfPageCounts(counts: PdfPageCount[]): { totalPages: number; totalSize: number } {
    return counts.reduce(
        (acc, curr) => ({ totalPages: acc.totalPages + curr.pageCount, totalSize: acc.totalSize + curr.fileSize }),
        { totalPages: 0, totalSize: 0 },
    );
}

export async function pdfPageCounter(file: PdfBytes, fileSize: number): Promise<string> {
    const { pageCount, fileSize: size } = await countPdfPages(file, fileSize);
    return `Pages: ${pageCount}, Size: ${size} bytes`;
}


