/**
 * DOM-free PDF tools built on pdf-lib. Each takes PDF files as bytes plus
 * form fields and returns text and/or files to download. Components load this
 * module with a dynamic import so pdf-lib stays out of first-load JavaScript.
 */
import {
    PDFArray,
    PDFDict,
    PDFDocument,
    PDFHexString,
    PDFName,
    PDFNumber,
    PDFRawStream,
    PDFRef,
    PDFStream,
    PDFString,
    StandardFonts,
    decodePDFRawStream,
    degrees,
    rgb,
    type PDFObject,
    type PDFPage,
} from "pdf-lib";
import { extractPdfText, imagesToPdf, reversePdf, stripPdfMetadata, tableToPdf, textToPdf } from "@/lib/pdf-ops";
import { parseCsv } from "@/lib/csv";

export interface PdfFile {
    name: string;
    bytes: Uint8Array;
    type?: string;
}

export interface PdfToolResult {
    text?: string;
    files?: { name: string; bytes: Uint8Array; mime: string }[];
}

type Fields = Record<string, string>;

const PDF_MIME = "application/pdf";
const stem = (name: string) => name.replace(/\.[^.]+$/, "") || "document";
const pdfOut = (name: string, bytes: Uint8Array): PdfToolResult => ({ files: [{ name, bytes, mime: PDF_MIME }] });

function one(files: PdfFile[]): PdfFile {
    if (!files.length) throw new Error("Choose a PDF file.");
    return files[0];
}

async function load(file: PdfFile): Promise<PDFDocument> {
    try {
        return await PDFDocument.load(file.bytes, { ignoreEncryption: true, updateMetadata: false });
    } catch {
        throw new Error(`${file.name} is not a readable PDF.`);
    }
}

/** Parses "1-3, 5, 8-" into zero-based page indices within 1..count. */
export function parsePageRanges(spec: string, count: number): number[] {
    const out = new Set<number>();
    const text = spec.trim();
    if (!text) throw new Error("Enter page numbers or ranges, such as 1-3, 5, 8-10.");
    for (const part of text.split(/[,;\s]+/).filter(Boolean)) {
        const m = /^(\d*)\s*(?:-\s*(\d*))?$/.exec(part);
        if (!m || (!m[1] && !m[2])) throw new Error(`"${part}" is not a page or range.`);
        const from = m[1] ? Number(m[1]) : 1;
        const to = part.includes("-") ? (m[2] ? Number(m[2]) : count) : from;
        if (from < 1 || to < from) throw new Error(`"${part}" is not a valid range.`);
        if (from > count) throw new Error(`Page ${from} does not exist; this PDF has ${count} pages.`);
        for (let p = from; p <= Math.min(to, count); p++) out.add(p - 1);
    }
    return [...out].sort((a, b) => a - b);
}

async function copyPages(src: PDFDocument, indices: number[]): Promise<Uint8Array> {
    if (!indices.length) throw new Error("No pages would be left in the PDF.");
    const out = await PDFDocument.create();
    const pages = await out.copyPages(src, indices);
    pages.forEach((p) => out.addPage(p));
    return out.save();
}

// ---------------------------------------------------------------- Page operations

export async function reversePages(files: PdfFile[]): Promise<PdfToolResult> {
    const f = one(files);
    return pdfOut(`${stem(f.name)}-reversed.pdf`, await reversePdf(f.bytes));
}

export async function removePageRanges(files: PdfFile[], fields: Fields): Promise<PdfToolResult> {
    const f = one(files);
    const src = await load(f);
    const remove = new Set(parsePageRanges(fields.pages ?? "", src.getPageCount()));
    const keep = src.getPageIndices().filter((i) => !remove.has(i));
    return { ...pdfOut(`${stem(f.name)}-trimmed.pdf`, await copyPages(src, keep)), text: `Removed ${remove.size} page(s); ${keep.length} remain.` };
}

export async function extractOddEven(files: PdfFile[], fields: Fields): Promise<PdfToolResult> {
    const f = one(files);
    const src = await load(f);
    const even = fields.which === "even";
    const keep = src.getPageIndices().filter((i) => (i % 2 === 1) === even);
    return pdfOut(`${stem(f.name)}-${even ? "even" : "odd"}.pdf`, await copyPages(src, keep));
}

export async function reorderPages(files: PdfFile[], fields: Fields): Promise<PdfToolResult> {
    const f = one(files);
    const src = await load(f);
    const count = src.getPageCount();
    const order = (fields.order ?? "").split(/[,;\s]+/).filter(Boolean).flatMap((part) => {
        const m = /^(\d+)(?:-(\d+))?$/.exec(part);
        if (!m) throw new Error(`"${part}" is not a page number or range.`);
        const a = Number(m[1]), b = m[2] ? Number(m[2]) : a;
        if (a < 1 || b < 1 || a > count || b > count) throw new Error(`Page numbers must be from 1 to ${count}.`);
        return a <= b ? Array.from({ length: b - a + 1 }, (_, i) => a + i - 1) : Array.from({ length: a - b + 1 }, (_, i) => a - i - 1);
    });
    if (!order.length) throw new Error("Enter the new page order, such as 3, 1, 2 or 5-1.");
    return { ...pdfOut(`${stem(f.name)}-reordered.pdf`, await copyPages(src, order)), text: `New order: ${order.map((i) => i + 1).join(", ")}` };
}

const SIZES: Record<string, [number, number]> = { a4: [595.28, 841.89], letter: [612, 792], legal: [612, 1008], a3: [841.89, 1190.55], a5: [419.53, 595.28], tabloid: [792, 1224] };

export async function resizePages(files: PdfFile[], fields: Fields): Promise<PdfToolResult> {
    const f = one(files);
    const src = await load(f);
    const target = SIZES[fields.size || "a4"];
    if (!target) throw new Error("Choose a page size.");
    const out = await PDFDocument.create();
    const embedded = await out.embedPages(src.getPages());
    const margin = Number(fields.margin || 0);
    src.getPages().forEach((page, i) => {
        const { width, height } = page.getSize();
        const landscape = fields.orientation === "auto" ? width > height : fields.orientation === "landscape";
        const [tw, th] = landscape ? [target[1], target[0]] : target;
        const scale = Math.min((tw - 2 * margin) / width, (th - 2 * margin) / height);
        const np = out.addPage([tw, th]);
        np.drawPage(embedded[i], { x: (tw - width * scale) / 2, y: (th - height * scale) / 2, xScale: scale, yScale: scale });
    });
    return pdfOut(`${stem(f.name)}-${fields.size || "a4"}.pdf`, await out.save());
}

export async function splitBySize(files: PdfFile[], fields: Fields): Promise<PdfToolResult> {
    const f = one(files);
    const src = await load(f);
    const limit = Number(fields.maxMb || 5) * 1024 * 1024;
    if (!(limit >= 100 * 1024)) throw new Error("Use a size limit of at least 0.1 MB.");
    const parts: { name: string; bytes: Uint8Array; mime: string }[] = [];
    let current: number[] = [];
    let last: Uint8Array | null = null;
    for (const i of src.getPageIndices()) {
        const trial = await copyPages(src, [...current, i]);
        if (trial.length > limit && current.length) {
            parts.push({ name: `${stem(f.name)}-part-${parts.length + 1}.pdf`, bytes: last!, mime: PDF_MIME });
            current = [i];
            last = await copyPages(src, current);
        } else {
            current.push(i);
            last = trial;
        }
    }
    if (current.length) parts.push({ name: `${stem(f.name)}-part-${parts.length + 1}.pdf`, bytes: last!, mime: PDF_MIME });
    const big = parts.filter((p) => p.bytes.length > limit).length;
    return { files: parts, text: `${parts.length} file(s).${big ? ` ${big} single page(s) are larger than the limit on their own.` : ""}` };
}

export async function splitSpreads(files: PdfFile[], fields: Fields): Promise<PdfToolResult> {
    const f = one(files);
    const src = await load(f);
    const out = await PDFDocument.create();
    const vertical = fields.direction === "horizontal-cut";
    for (const i of src.getPageIndices()) {
        const [a, b] = await out.copyPages(src, [i, i]);
        const { x, y, width, height } = a.getMediaBox();
        if (vertical) {
            a.setCropBox(x, y + height / 2, width, height / 2);
            a.setMediaBox(x, y + height / 2, width, height / 2);
            b.setCropBox(x, y, width, height / 2);
            b.setMediaBox(x, y, width, height / 2);
        } else {
            a.setCropBox(x, y, width / 2, height);
            a.setMediaBox(x, y, width / 2, height);
            b.setCropBox(x + width / 2, y, width / 2, height);
            b.setMediaBox(x + width / 2, y, width / 2, height);
        }
        out.addPage(a);
        out.addPage(b);
    }
    return pdfOut(`${stem(f.name)}-split.pdf`, await out.save());
}

export async function nUp(files: PdfFile[], fields: Fields): Promise<PdfToolResult> {
    const f = one(files);
    const src = await load(f);
    const per = Number(fields.perSheet || 2);
    if (![2, 4, 6, 9].includes(per)) throw new Error("Choose 2, 4, 6 or 9 pages per sheet.");
    const [cols, rows] = per === 2 ? [2, 1] : per === 4 ? [2, 2] : per === 6 ? [3, 2] : [3, 3];
    const sheet = SIZES[fields.size || "a4"];
    const [sw, sh] = per === 2 || per === 6 ? [sheet[1], sheet[0]] : sheet;
    const out = await PDFDocument.create();
    const embedded = await out.embedPages(src.getPages());
    const gap = 12;
    for (let s = 0; s < embedded.length; s += per) {
        const page = out.addPage([sw, sh]);
        const cw = (sw - gap * (cols + 1)) / cols, ch = (sh - gap * (rows + 1)) / rows;
        embedded.slice(s, s + per).forEach((e, k) => {
            const col = k % cols, row = Math.floor(k / cols);
            const scale = Math.min(cw / e.width, ch / e.height);
            const x = gap + col * (cw + gap) + (cw - e.width * scale) / 2;
            const y = sh - gap - (row + 1) * ch - row * gap + (ch - e.height * scale) / 2;
            page.drawPage(e, { x, y, xScale: scale, yScale: scale });
            if (fields.border === "yes") page.drawRectangle({ x, y, width: e.width * scale, height: e.height * scale, borderColor: rgb(0.7, 0.7, 0.7), borderWidth: 0.5 });
        });
    }
    return pdfOut(`${stem(f.name)}-${per}-up.pdf`, await out.save());
}

export async function booklet(files: PdfFile[]): Promise<PdfToolResult> {
    const f = one(files);
    const src = await load(f);
    const count = src.getPageCount();
    const total = Math.ceil(count / 4) * 4;
    const out = await PDFDocument.create();
    const embedded = await out.embedPages(src.getPages());
    const { width, height } = embedded[0];
    const order: (number | null)[] = [];
    for (let i = 0; i < total / 2; i += 2) order.push(total - 1 - i, i, i + 1, total - 2 - i);
    for (let s = 0; s < order.length; s += 2) {
        const sheet = out.addPage([width * 2, height]);
        [order[s], order[s + 1]].forEach((idx, side) => {
            if (idx === null || idx >= count) return;
            const e = embedded[idx];
            const scale = Math.min(width / e.width, height / e.height);
            sheet.drawPage(e, { x: side * width + (width - e.width * scale) / 2, y: (height - e.height * scale) / 2, xScale: scale, yScale: scale });
        });
    }
    return { ...pdfOut(`${stem(f.name)}-booklet.pdf`, await out.save()), text: `${total / 4} sheet(s), printed double-sided and folded in half. ${total - count ? `${total - count} blank page(s) were added to make a multiple of 4.` : ""}` };
}

// ---------------------------------------------------------------- Stamping

type Corner = "bottom-right" | "bottom-left" | "bottom-center" | "top-right" | "top-left" | "top-center";

async function stamp(files: PdfFile[], label: (i: number, n: number) => string, fields: Fields, suffix: string): Promise<PdfToolResult> {
    const f = one(files);
    const doc = await load(f);
    const font = await doc.embedFont(fields.bold === "yes" ? StandardFonts.HelveticaBold : StandardFonts.Helvetica);
    const size = Number(fields.fontSize || 10);
    const pos = (fields.position || "bottom-right") as Corner;
    const margin = 24;
    const pages = doc.getPages();
    pages.forEach((page, i) => {
        const text = label(i, pages.length);
        const { width, height } = page.getSize();
        const tw = font.widthOfTextAtSize(text, size);
        const x = pos.endsWith("left") ? margin : pos.endsWith("right") ? width - margin - tw : (width - tw) / 2;
        const y = pos.startsWith("top") ? height - margin - size : margin;
        page.drawText(text, { x, y, size, font, color: rgb(0.1, 0.1, 0.1) });
    });
    return pdfOut(`${stem(f.name)}-${suffix}.pdf`, await doc.save());
}

export async function batesNumber(files: PdfFile[], fields: Fields): Promise<PdfToolResult> {
    const start = Number(fields.start || 1);
    const digits = Math.max(1, Math.min(12, Number(fields.digits || 6)));
    if (!Number.isInteger(start) || start < 0) throw new Error("The starting number must be a whole number.");
    const prefix = (fields.prefix ?? "").slice(0, 30);
    const suffix = (fields.suffix ?? "").slice(0, 30);
    const res = await stamp(files, (i) => `${prefix}${String(start + i).padStart(digits, "0")}${suffix}`, fields, "bates");
    return { ...res, text: `Numbered ${prefix}${String(start).padStart(digits, "0")}${suffix} onwards.` };
}

export async function dateStamp(files: PdfFile[], fields: Fields): Promise<PdfToolResult> {
    const raw = (fields.date ?? "").trim();
    const date = raw ? new Date(`${raw}T00:00:00`) : new Date();
    if (Number.isNaN(date.getTime())) throw new Error("Enter the date as YYYY-MM-DD, or leave it empty for today.");
    const formatted = date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    const label = (fields.label ?? "").trim();
    return stamp(files, (i, n) => [label, formatted, fields.pageNumbers === "yes" ? `Page ${i + 1} of ${n}` : ""].filter(Boolean).join("  ·  "), fields, "dated");
}

export async function watermark(files: PdfFile[], fields: Fields): Promise<PdfToolResult> {
    const f = one(files);
    const text = (fields.text ?? "").trim();
    if (!text) throw new Error("Enter the watermark text.");
    const doc = await load(f);
    const font = await doc.embedFont(StandardFonts.HelveticaBold);
    const opacity = Math.max(0.05, Math.min(1, Number(fields.opacity || 20) / 100));
    const angle = Number(fields.angle || 45);
    for (const page of doc.getPages()) {
        const { width, height } = page.getSize();
        const size = Math.min(120, Number(fields.fontSize) || Math.min(width, height) / Math.max(4, text.length * 0.6));
        const tw = font.widthOfTextAtSize(text, size);
        const rad = (angle * Math.PI) / 180;
        page.drawText(text, { x: width / 2 - (tw / 2) * Math.cos(rad) + (size / 2) * Math.sin(rad), y: height / 2 - (tw / 2) * Math.sin(rad) - (size / 2) * Math.cos(rad), size, font, color: rgb(0.5, 0.5, 0.5), opacity, rotate: degrees(angle) });
    }
    return pdfOut(`${stem(f.name)}-watermarked.pdf`, await doc.save());
}

// ---------------------------------------------------------------- Metadata

export async function removeMetadata(files: PdfFile[]): Promise<PdfToolResult> {
    const f = one(files);
    return { ...pdfOut(`${stem(f.name)}-clean.pdf`, await stripPdfMetadata(f.bytes)), text: "Removed title, author, subject, keywords, creator, producer, dates and XMP metadata." };
}

export async function editMetadata(files: PdfFile[], fields: Fields): Promise<PdfToolResult> {
    const f = one(files);
    const doc = await load(f);
    const set = (k: string, fn: (v: string) => void) => {
        const v = fields[k];
        if (v !== undefined && v.trim() !== "") fn(v.trim());
    };
    set("title", (v) => doc.setTitle(v, { showInWindowTitleBar: true }));
    set("author", (v) => doc.setAuthor(v));
    set("subject", (v) => doc.setSubject(v));
    set("keywords", (v) => doc.setKeywords(v.split(",").map((s) => s.trim()).filter(Boolean)));
    set("creator", (v) => doc.setCreator(v));
    set("producer", (v) => doc.setProducer(v));
    doc.setModificationDate(new Date());
    const bytes = await doc.save();
    const check = await PDFDocument.load(bytes, { updateMetadata: false });
    return { ...pdfOut(`${stem(f.name)}-metadata.pdf`, bytes), text: `Title: ${check.getTitle() ?? "—"}\nAuthor: ${check.getAuthor() ?? "—"}\nSubject: ${check.getSubject() ?? "—"}\nKeywords: ${check.getKeywords() ?? "—"}\nCreator: ${check.getCreator() ?? "—"}\nProducer: ${check.getProducer() ?? "—"}` };
}

// ---------------------------------------------------------------- Inspectors

const decodeText = (o: PDFObject | undefined): string => (o instanceof PDFString || o instanceof PDFHexString ? o.decodeText() : o instanceof PDFName ? o.decodeText() : o ? o.toString() : "");

function resolve(doc: PDFDocument, o: PDFObject | undefined): PDFObject | undefined {
    return o instanceof PDFRef ? doc.context.lookup(o) : o;
}

function annotations(doc: PDFDocument, page: PDFPage): PDFDict[] {
    const annots = resolve(doc, page.node.get(PDFName.of("Annots")));
    if (!(annots instanceof PDFArray)) return [];
    return annots.asArray().map((a) => resolve(doc, a)).filter((a): a is PDFDict => a instanceof PDFDict);
}

export async function pdfVersion(files: PdfFile[]): Promise<PdfToolResult> {
    const lines: string[] = [];
    for (const f of files) {
        const head = new TextDecoder("latin1").decode(f.bytes.subarray(0, 1024));
        const m = /%PDF-(\d\.\d)/.exec(head);
        if (!m) {
            lines.push(`${f.name}: not a PDF (no %PDF header)`);
            continue;
        }
        const doc = await load(f);
        const catalogVersion = decodeText(doc.catalog.get(PDFName.of("Version")));
        const tail = new TextDecoder("latin1").decode(f.bytes.subarray(Math.max(0, f.bytes.length - 2048)));
        const updates = (new TextDecoder("latin1").decode(f.bytes).match(/%%EOF/g) ?? []).length;
        const effective = catalogVersion && catalogVersion.replace("/", "") > m[1] ? catalogVersion.replace("/", "") : m[1];
        lines.push(`${f.name}\n  Header version: PDF ${m[1]}${catalogVersion ? `\n  Catalog /Version: ${catalogVersion.replace("/", "")}` : ""}\n  Effective version: PDF ${effective}\n  Linearized (fast web view): ${/\/Linearized/.test(head) ? "yes" : "no"}\n  Incremental updates: ${Math.max(0, updates - 1)}\n  Cross-reference stream: ${/\/Type\s*\/XRef/.test(tail) || /startxref/.test(tail) && !/trailer/.test(tail) ? "yes" : "no"}\n  Pages: ${doc.getPageCount()}`);
    }
    return { text: lines.join("\n\n") };
}

export async function formFields(files: PdfFile[]): Promise<PdfToolResult> {
    const doc = await load(one(files));
    const fieldsList = doc.getForm().getFields();
    if (!fieldsList.length) return { text: "This PDF has no form fields." };
    const describe = (fld: (typeof fieldsList)[number]) => {
        const kind = fld.constructor.name.replace(/^PDF/, "").replace(/Field$/, "");
        const f = fld as unknown as { getText?: () => string | undefined; isChecked?: () => boolean; getSelected?: () => string[]; getOptions?: () => string[] };
        const value = f.getText ? f.getText() ?? "" : f.isChecked ? (f.isChecked() ? "checked" : "unchecked") : f.getSelected ? f.getSelected().join(", ") : "";
        const opts = f.getOptions ? ` options: ${f.getOptions().join(" | ")}` : "";
        return `• ${fld.getName()} (${kind})${fld.isReadOnly() ? " read-only" : ""}${fld.isRequired() ? " required" : ""}${value ? ` = ${JSON.stringify(value)}` : ""}${opts}`;
    };
    return { text: `${fieldsList.length} form field(s):\n${fieldsList.map(describe).join("\n")}` };
}

export async function extractLinks(files: PdfFile[], fields: Fields): Promise<PdfToolResult> {
    const doc = await load(one(files));
    const links: { page: number; url: string }[] = [];
    doc.getPages().forEach((page, i) => {
        for (const a of annotations(doc, page)) {
            if (decodeText(a.get(PDFName.of("Subtype"))) !== "Link") continue;
            const action = resolve(doc, a.get(PDFName.of("A")));
            if (action instanceof PDFDict) {
                const uri = decodeText(resolve(doc, action.get(PDFName.of("URI"))));
                if (uri) links.push({ page: i + 1, url: uri });
            }
        }
    });
    const list = fields.unique === "no" ? links : links.filter((l, i) => links.findIndex((x) => x.url === l.url) === i);
    if (!list.length) return { text: "No web links were found in this PDF's link annotations." };
    if (fields.format === "csv") return { text: ["page,url", ...list.map((l) => `${l.page},"${l.url.replace(/"/g, '""')}"`)].join("\n") };
    return { text: `${list.length} link(s):\n${list.map((l) => `p.${l.page}\t${l.url}`).join("\n")}` };
}

export async function exportAnnotations(files: PdfFile[]): Promise<PdfToolResult> {
    const doc = await load(one(files));
    const rows: string[] = [];
    doc.getPages().forEach((page, i) => {
        for (const a of annotations(doc, page)) {
            const type = decodeText(a.get(PDFName.of("Subtype")));
            if (type === "Link" || type === "Widget") continue;
            const contents = decodeText(resolve(doc, a.get(PDFName.of("Contents"))));
            const author = decodeText(resolve(doc, a.get(PDFName.of("T"))));
            rows.push(`p.${i + 1}  ${type}${author ? ` by ${author}` : ""}${contents ? `: ${contents.replace(/\s+/g, " ")}` : ""}`);
        }
    });
    return { text: rows.length ? `${rows.length} annotation(s):\n${rows.join("\n")}` : "This PDF has no comments, highlights or other annotations." };
}

export async function extractAttachments(files: PdfFile[]): Promise<PdfToolResult> {
    const doc = await load(one(files));
    const out: { name: string; bytes: Uint8Array; mime: string }[] = [];
    const visit = (node: PDFObject | undefined) => {
        const dict = resolve(doc, node);
        if (!(dict instanceof PDFDict)) return;
        const names = resolve(doc, dict.get(PDFName.of("Names")));
        if (names instanceof PDFArray) {
            const arr = names.asArray();
            for (let i = 0; i + 1 < arr.length; i += 2) {
                const spec = resolve(doc, arr[i + 1]);
                if (!(spec instanceof PDFDict)) continue;
                const fname = decodeText(resolve(doc, spec.get(PDFName.of("UF")) ?? spec.get(PDFName.of("F")))) || decodeText(arr[i]) || `attachment-${out.length + 1}`;
                const ef = resolve(doc, spec.get(PDFName.of("EF")));
                if (!(ef instanceof PDFDict)) continue;
                const stream = resolve(doc, ef.get(PDFName.of("UF")) ?? ef.get(PDFName.of("F")));
                if (stream instanceof PDFRawStream) {
                    const filter = decodeText(stream.dict.get(PDFName.of("Filter")));
                    out.push({ name: fname, bytes: filter ? decodeStream(stream) : stream.contents, mime: "application/octet-stream" });
                }
            }
        }
        const kids = resolve(doc, dict.get(PDFName.of("Kids")));
        if (kids instanceof PDFArray) kids.asArray().forEach(visit);
    };
    const namesDict = resolve(doc, doc.catalog.get(PDFName.of("Names")));
    if (namesDict instanceof PDFDict) visit(namesDict.get(PDFName.of("EmbeddedFiles")));
    if (!out.length) return { text: "This PDF has no embedded file attachments." };
    return { files: out, text: `${out.length} attachment(s): ${out.map((o) => `${o.name} (${(o.bytes.length / 1024).toFixed(1)} KB)`).join(", ")}` };
}

function decodeStream(stream: PDFRawStream): Uint8Array {
    try {
        return decodePDFRawStream(stream).decode();
    } catch {
        return stream.contents;
    }
}

interface Usage {
    images: number;
    imageBytes: number;
    fonts: number;
    fontBytes: number;
    content: number;
    contentBytes: number;
    other: number;
    otherBytes: number;
}

function classify(doc: PDFDocument): Usage {
    const u: Usage = { images: 0, imageBytes: 0, fonts: 0, fontBytes: 0, content: 0, contentBytes: 0, other: 0, otherBytes: 0 };
    for (const [, obj] of doc.context.enumerateIndirectObjects()) {
        if (!(obj instanceof PDFStream)) continue;
        const size = obj instanceof PDFRawStream ? obj.contents.length : 0;
        const subtype = decodeText(obj.dict.get(PDFName.of("Subtype")));
        const type = decodeText(obj.dict.get(PDFName.of("Type")));
        if (subtype === "Image") {
            u.images++;
            u.imageBytes += size;
        } else if (/^(Type1C|CIDFontType0C|OpenType)$/.test(subtype) || obj.dict.has(PDFName.of("Length1")) || obj.dict.has(PDFName.of("Length2"))) {
            u.fonts++;
            u.fontBytes += size;
        } else if (!type && !subtype) {
            u.content++;
            u.contentBytes += size;
        } else {
            u.other++;
            u.otherBytes += size;
        }
    }
    return u;
}

const kb = (b: number) => (b >= 1048576 ? `${(b / 1048576).toFixed(2)} MB` : `${(b / 1024).toFixed(1)} KB`);

export async function sizeAnalysis(files: PdfFile[]): Promise<PdfToolResult> {
    const f = one(files);
    const doc = await load(f);
    const u = classify(doc);
    const total = f.bytes.length;
    const structure = Math.max(0, total - u.imageBytes - u.fontBytes - u.contentBytes - u.otherBytes);
    const pct = (b: number) => `${((b / total) * 100).toFixed(1)}%`;
    const tips: string[] = [];
    if (u.imageBytes / total > 0.5) tips.push("Images are most of the file; compressing or downscaling them will shrink it the most.");
    if (u.fontBytes / total > 0.3) tips.push("Fonts take a large share; subsetting fonts when exporting would help.");
    return {
        text: [
            `${f.name}: ${kb(total)}, ${doc.getPageCount()} page(s), about ${kb(total / Math.max(1, doc.getPageCount()))} per page`,
            "",
            `Images:        ${kb(u.imageBytes).padStart(10)}  ${pct(u.imageBytes).padStart(6)}  (${u.images} image streams)`,
            `Fonts:         ${kb(u.fontBytes).padStart(10)}  ${pct(u.fontBytes).padStart(6)}  (${u.fonts} embedded font files)`,
            `Page content:  ${kb(u.contentBytes).padStart(10)}  ${pct(u.contentBytes).padStart(6)}  (${u.content} streams)`,
            `Other streams: ${kb(u.otherBytes).padStart(10)}  ${pct(u.otherBytes).padStart(6)}  (${u.other} streams)`,
            `Structure:     ${kb(structure).padStart(10)}  ${pct(structure).padStart(6)}  (objects, cross-reference, metadata)`,
            ...(tips.length ? ["", ...tips] : []),
        ].join("\n"),
    };
}

function walkResources(doc: PDFDocument, visit: (res: PDFDict, page: number) => void) {
    doc.getPages().forEach((page, i) => {
        const res = resolve(doc, page.node.get(PDFName.of("Resources")));
        if (!(res instanceof PDFDict)) return;
        visit(res, i + 1);
        const xo = resolve(doc, res.get(PDFName.of("XObject")));
        if (xo instanceof PDFDict) for (const [, v] of xo.entries()) {
            const s = resolve(doc, v);
            if (s instanceof PDFStream && decodeText(s.dict.get(PDFName.of("Subtype"))) === "Form") {
                const inner = resolve(doc, s.dict.get(PDFName.of("Resources")));
                if (inner instanceof PDFDict) visit(inner, i + 1);
            }
        }
    });
}

export async function fontInspector(files: PdfFile[]): Promise<PdfToolResult> {
    const doc = await load(one(files));
    const fonts = new Map<string, { type: string; embedded: boolean; subset: boolean; pages: Set<number>; encoding: string }>();
    walkResources(doc, (res, page) => {
        const fd = resolve(doc, res.get(PDFName.of("Font")));
        if (!(fd instanceof PDFDict)) return;
        for (const [, ref] of fd.entries()) {
            const font = resolve(doc, ref);
            if (!(font instanceof PDFDict)) continue;
            const base = decodeText(font.get(PDFName.of("BaseFont"))).replace(/^\//, "") || "(unnamed)";
            const type = decodeText(font.get(PDFName.of("Subtype")));
            let descriptor = resolve(doc, font.get(PDFName.of("FontDescriptor")));
            const desc = resolve(doc, font.get(PDFName.of("DescendantFonts")));
            if (!descriptor && desc instanceof PDFArray) {
                const d0 = resolve(doc, desc.get(0));
                if (d0 instanceof PDFDict) descriptor = resolve(doc, d0.get(PDFName.of("FontDescriptor")));
            }
            const embedded = descriptor instanceof PDFDict && ["FontFile", "FontFile2", "FontFile3"].some((k) => (descriptor as PDFDict).has(PDFName.of(k)));
            const entry = fonts.get(base) ?? { type, embedded, subset: /^[A-Z]{6}\+/.test(base), pages: new Set<number>(), encoding: decodeText(font.get(PDFName.of("Encoding"))) };
            entry.pages.add(page);
            fonts.set(base, entry);
        }
    });
    if (!fonts.size) return { text: "No fonts found (the PDF may contain only images)." };
    const notEmbedded = [...fonts.values()].filter((f) => !f.embedded && f.type !== "Type3").length;
    return {
        text: [
            `${fonts.size} font(s)${notEmbedded ? `, ${notEmbedded} not embedded (they may look different on other computers)` : ", all embedded"}:`,
            "",
            ...[...fonts].map(([name, f]) => `• ${name}\n    ${f.type || "?"} · ${f.embedded ? (f.subset ? "embedded subset" : "fully embedded") : "NOT embedded"}${f.encoding ? ` · ${f.encoding.replace(/^\//, "")}` : ""} · pages ${[...f.pages].slice(0, 12).join(", ")}${f.pages.size > 12 ? "…" : ""}`),
        ].join("\n"),
    };
}

export async function colorSpaceInspector(files: PdfFile[]): Promise<PdfToolResult> {
    const doc = await load(one(files));
    const spaces = new Map<string, number>();
    const add = (k: string) => spaces.set(k, (spaces.get(k) ?? 0) + 1);
    const nameOf = (cs: PDFObject | undefined): string => {
        const r = resolve(doc, cs);
        if (r instanceof PDFName) return r.decodeText();
        if (r instanceof PDFArray) {
            const head = decodeText(resolve(doc, r.get(0))).replace(/^\//, "");
            if (head === "ICCBased") {
                const s = resolve(doc, r.get(1));
                const nComp = s instanceof PDFStream ? (s.dict.get(PDFName.of("N")) as PDFNumber | undefined)?.asNumber() : undefined;
                return `ICCBased (${nComp === 4 ? "CMYK" : nComp === 1 ? "Gray" : "RGB"})`;
            }
            return head;
        }
        return "unknown";
    };
    for (const [, obj] of doc.context.enumerateIndirectObjects()) {
        if (obj instanceof PDFStream && decodeText(obj.dict.get(PDFName.of("Subtype"))) === "Image") {
            if (obj.dict.get(PDFName.of("ImageMask"))) add("Image: stencil mask");
            else add(`Image: ${nameOf(obj.dict.get(PDFName.of("ColorSpace"))).replace(/^\//, "")}`);
        }
    }
    walkResources(doc, (res) => {
        const cs = resolve(doc, res.get(PDFName.of("ColorSpace")));
        if (cs instanceof PDFDict) for (const [, v] of cs.entries()) add(`Named space: ${nameOf(v).replace(/^\//, "")}`);
    });
    const intents = resolve(doc, doc.catalog.get(PDFName.of("OutputIntents")));
    const lines = [...spaces].sort((a, b) => b[1] - a[1]).map(([k, n]) => `• ${k} × ${n}`);
    const cmyk = [...spaces.keys()].some((k) => /CMYK/.test(k));
    return { text: [`Colour spaces used:`, ...(lines.length ? lines : ["• Only device colours in page content (no images or named spaces)"]), "", `Output intent (print profile): ${intents instanceof PDFArray && intents.size() ? "present" : "none"}`, `Print readiness: ${cmyk ? "contains CMYK, typical for print" : "RGB/gray only, typical for screen"}`].join("\n") };
}

export async function structureInspector(files: PdfFile[]): Promise<PdfToolResult> {
    const f = one(files);
    const doc = await load(f);
    const objs = doc.context.enumerateIndirectObjects();
    const pages = doc.getPages();
    const sizes = new Map<string, number>();
    for (const p of pages) {
        const { width, height } = p.getSize();
        const key = `${Math.round(width)}×${Math.round(height)} pt (${(width / 72 * 25.4).toFixed(0)}×${(height / 72 * 25.4).toFixed(0)} mm)${p.getRotation().angle ? `, rotated ${p.getRotation().angle}°` : ""}`;
        sizes.set(key, (sizes.get(key) ?? 0) + 1);
    }
    const cat = doc.catalog;
    const has = (k: string) => (cat.has(PDFName.of(k)) ? "yes" : "no");
    const names = resolve(doc, cat.get(PDFName.of("Names")));
    return {
        text: [
            `File: ${f.name} (${kb(f.bytes.length)})`,
            `Pages: ${pages.length}`,
            ...[...sizes].map(([k, n]) => `  ${n} × ${k}`),
            `Indirect objects: ${objs.length}`,
            `Streams: ${objs.filter(([, o]) => o instanceof PDFStream).length}`,
            "",
            `Bookmarks (outline): ${has("Outlines")}`,
            `Interactive form (AcroForm): ${has("AcroForm")} (${doc.getForm().getFields().length} fields)`,
            `Tagged (StructTreeRoot): ${has("StructTreeRoot")}`,
            `Embedded files: ${names instanceof PDFDict && names.has(PDFName.of("EmbeddedFiles")) ? "yes" : "no"}`,
            `JavaScript: ${names instanceof PDFDict && names.has(PDFName.of("JavaScript")) || cat.has(PDFName.of("OpenAction")) ? "present (review before opening elsewhere)" : "no"}`,
            `XMP metadata: ${has("Metadata")}`,
            `Page labels: ${has("PageLabels")}`,
            "",
            `Title: ${doc.getTitle() ?? "—"}`,
            `Author: ${doc.getAuthor() ?? "—"}`,
            `Creator: ${doc.getCreator() ?? "—"}`,
            `Producer: ${doc.getProducer() ?? "—"}`,
            `Created: ${doc.getCreationDate()?.toISOString() ?? "—"}`,
            `Modified: ${doc.getModificationDate()?.toISOString() ?? "—"}`,
        ].join("\n"),
    };
}

export async function accessibilityCheck(files: PdfFile[]): Promise<PdfToolResult> {
    const f = one(files);
    const doc = await load(f);
    const cat = doc.catalog;
    const markInfo = resolve(doc, cat.get(PDFName.of("MarkInfo")));
    const marked = markInfo instanceof PDFDict && decodeText(markInfo.get(PDFName.of("Marked"))) === "true";
    const lang = decodeText(resolve(doc, cat.get(PDFName.of("Lang"))));
    const prefs = resolve(doc, cat.get(PDFName.of("ViewerPreferences")));
    const showTitle = prefs instanceof PDFDict && decodeText(prefs.get(PDFName.of("DisplayDocTitle"))) === "true";
    const text = await extractPdfText(f.bytes).catch(() => "");
    const fonts = (await fontInspector(files)).text ?? "";
    const checks: [boolean, string, string][] = [
        [cat.has(PDFName.of("StructTreeRoot")) && marked, "Tagged PDF (structure tree)", "Screen readers need tags for headings, lists and reading order. Export with 'tagged PDF' enabled."],
        [!!lang, `Document language${lang ? `: ${lang}` : ""}`, "Set the document language so screen readers pronounce text correctly."],
        [!!doc.getTitle(), `Title${doc.getTitle() ? `: ${doc.getTitle()}` : ""}`, "Add a descriptive title in the document properties."],
        [showTitle, "Shows the title instead of the file name", "Enable 'Display document title' in the viewer preferences."],
        [text.replace(/\s/g, "").length > 20, "Contains real, selectable text", "The pages look like scanned images; run OCR so the text can be read aloud and searched."],
        [!/NOT embedded/.test(fonts), "All fonts embedded", "Embed fonts so the text renders and extracts reliably."],
        [cat.has(PDFName.of("Outlines")) || doc.getPageCount() < 10, "Bookmarks for navigation (needed for long documents)", "Add bookmarks so long documents can be navigated."],
    ];
    const passed = checks.filter(([ok]) => ok).length;
    return { text: [`Accessibility check: ${passed} of ${checks.length} passed`, "", ...checks.map(([ok, label, fix]) => `${ok ? "✓" : "✗"} ${label}${ok ? "" : `\n    ${fix}`}`), "", "This is an automated pre-check; a full PDF/UA review also needs manual checks of alt text and reading order."].join("\n") };
}

// ---------------------------------------------------------------- Text

export async function wordCount(files: PdfFile[]): Promise<PdfToolResult> {
    const lines: string[] = [];
    let totalWords = 0;
    for (const f of files) {
        const text = await extractPdfText(f.bytes).catch(() => {
            throw new Error(`${f.name} could not be read.`);
        });
        const words = text.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) ?? [];
        const pages = (await load(f)).getPageCount();
        totalWords += words.length;
        lines.push(`${f.name}: ${words.length.toLocaleString("en-US")} words, ${[...text.replace(/\s/g, "")].length.toLocaleString("en-US")} characters, ${pages} page(s), ~${Math.ceil(words.length / 238)} min read${words.length < 20 ? " (little or no text; it may be scanned images)" : ""}`);
    }
    if (files.length > 1) lines.push("", `Total: ${totalWords.toLocaleString("en-US")} words across ${files.length} files`);
    return { text: lines.join("\n") };
}

export async function searchPdfs(files: PdfFile[], fields: Fields): Promise<PdfToolResult> {
    const query = (fields.query ?? "").trim();
    if (!query) throw new Error("Enter a word or phrase to search for.");
    if (!files.length) throw new Error("Choose one or more PDF files.");
    const caseSensitive = fields.caseSensitive === "yes";
    const re = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), caseSensitive ? "g" : "gi");
    const out: string[] = [];
    let total = 0;
    for (const f of files) {
        const text = (await extractPdfText(f.bytes).catch(() => "")).replace(/\s+/g, " ");
        const hits = [...text.matchAll(re)];
        total += hits.length;
        out.push(`${f.name}: ${hits.length} match${hits.length === 1 ? "" : "es"}`);
        hits.slice(0, 10).forEach((m) => out.push(`   …${text.slice(Math.max(0, m.index! - 50), m.index! + query.length + 50).trim()}…`));
        if (hits.length > 10) out.push(`   …and ${hits.length - 10} more`);
    }
    return { text: `"${query}": ${total} match${total === 1 ? "" : "es"} in ${files.length} file(s)\n\n${out.join("\n")}` };
}

export async function removeBlankPages(files: PdfFile[]): Promise<PdfToolResult> {
    const f = one(files);
    const src = await load(f);
    const blank: number[] = [];
    src.getPages().forEach((page, i) => {
        const contents = resolve(src, page.node.get(PDFName.of("Contents")));
        const streams = contents instanceof PDFArray ? contents.asArray().map((c) => resolve(src, c)) : [contents];
        let ops = "";
        for (const s of streams) if (s instanceof PDFRawStream) ops += new TextDecoder("latin1").decode(decodeStream(s));
        const res = resolve(src, page.node.get(PDFName.of("Resources")));
        const xo = res instanceof PDFDict ? resolve(src, res.get(PDFName.of("XObject"))) : undefined;
        const drawsSomething = /\b(Tj|TJ|'|"|Do|f\*?|F|B\*?|b\*?|S|s|sh|BI)\b/.test(ops.replace(/\([^)]*\)/g, "()"));
        if (!drawsSomething && !(xo instanceof PDFDict && xo.entries().length) && annotations(src, page).length === 0) blank.push(i);
    });
    const keep = src.getPageIndices().filter((i) => !blank.includes(i));
    if (!blank.length) return { text: "No blank pages were found." };
    return { ...pdfOut(`${stem(f.name)}-no-blanks.pdf`, await copyPages(src, keep)), text: `Removed ${blank.length} blank page(s): ${blank.map((i) => i + 1).join(", ")}.` };
}

// ---------------------------------------------------------------- Conversions into PDF

export async function imagesIntoPdf(files: PdfFile[]): Promise<PdfToolResult> {
    if (!files.length) throw new Error("Choose one or more images.");
    const bad = files.find((f) => !/png|jpe?g/i.test(f.type ?? f.name));
    if (bad) throw new Error(`${bad.name} is not a PNG or JPG image.`);
    const bytes = await imagesToPdf(files.map((f) => ({ bytes: f.bytes, type: f.type || (/\.png$/i.test(f.name) ? "image/png" : "image/jpeg") })));
    return { ...pdfOut(`${files.length === 1 ? stem(files[0].name) : "images"}.pdf`, bytes), text: `Created a ${files.length}-page PDF.` };
}

export async function csvIntoPdf(files: PdfFile[], fields: Fields): Promise<PdfToolResult> {
    const f = one(files);
    const text = new TextDecoder().decode(f.bytes);
    const first = text.split(/\r?\n/, 1)[0];
    const rows = parseCsv(text.trim().replace(/\r\n?/g, "\n"), first.includes("\t") ? "\t" : first.split(";").length > first.split(",").length ? ";" : ",");
    if (!rows.length) throw new Error("The CSV file is empty.");
    return pdfOut(`${stem(f.name)}.pdf`, await tableToPdf(rows, (fields.title ?? "").trim() || stem(f.name)));
}

export async function textFileIntoPdf(files: PdfFile[], fields: Fields): Promise<PdfToolResult> {
    const f = one(files);
    let text = new TextDecoder().decode(f.bytes);
    if (fields.markdown === "yes" || /\.(md|markdown)$/i.test(f.name)) {
        text = text
            .replace(/^```[^\n]*\n?/gm, "")
            .replace(/^#{1,6}\s+(.+)$/gm, (_, h: string) => h.toUpperCase())
            .replace(/\*\*(.+?)\*\*|__(.+?)__/g, "$1$2")
            .replace(/(^|\W)[*_](\S.*?)[*_](?=\W|$)/g, "$1$2")
            .replace(/!\[([^\]]*)\]\([^)]*\)/g, "[image: $1]")
            .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1 ($2)")
            .replace(/^\s*[-*+]\s+/gm, "• ")
            .replace(/^>\s?/gm, "  ");
    }
    if (!text.trim()) throw new Error("The file has no text.");
    return pdfOut(`${stem(f.name)}.pdf`, await textToPdf(text, (fields.title ?? "").trim() || stem(f.name)));
}
