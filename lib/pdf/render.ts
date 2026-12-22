/**
 * PDF tools that need page rendering or positioned text, built on pdf.js (loaded
 * on demand with its own worker) plus pdf-lib for writing new PDFs.
 */

import { strToU8, zipSync } from "fflate";
import { PDFDocument } from "pdf-lib";
import type { PDFDocumentProxy, TextItem } from "pdfjs-dist/types/src/display/api";

export interface PdfInput {
    name: string;
    bytes: Uint8Array;
    type?: string;
}

export interface PdfRenderResult {
    text?: string;
    files?: { name: string; bytes: Uint8Array; mime: string }[];
}

type Fields = Record<string, string>;
type Fmt = "png" | "jpeg" | "webp";

const stem = (n: string) => n.replace(/\.[^.]+$/, "") || "document";
const num = (f: Fields, k: string, d: number) => {
    const v = Number(f[k]);
    return f[k] !== undefined && f[k] !== "" && Number.isFinite(v) ? v : d;
};

let worker: Worker | null = null;

export async function openPdf(bytes: Uint8Array, password?: string): Promise<PDFDocumentProxy> {
    const pdfjs = await import("pdfjs-dist");
    if (!worker && typeof Worker !== "undefined") {
        worker = new Worker(new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url), { type: "module" });
        pdfjs.GlobalWorkerOptions.workerPort = worker;
    }
    try {
        return await pdfjs.getDocument({ data: bytes.slice(), password, enableXfa: false }).promise;
    } catch (e) {
        const name = (e as { name?: string }).name;
        if (name === "PasswordException") throw new Error(password ? "That password is not correct." : "This PDF is password-protected. Enter the password.");
        throw new Error("This file could not be opened as a PDF.");
    }
}

/** Parse "1-3, 5" into zero-based page indices; empty means all pages. */
export function pageList(spec: string | undefined, count: number): number[] {
    const s = (spec ?? "").trim();
    if (!s || s.toLowerCase() === "all") return Array.from({ length: count }, (_, i) => i);
    const out: number[] = [];
    for (const part of s.split(/[,;\s]+/).filter(Boolean)) {
        const m = /^(\d+)(?:-(\d+)?)?$/.exec(part);
        if (!m) throw new Error(`"${part}" is not a page or range.`);
        const a = Number(m[1]), b = m[2] ? Number(m[2]) : part.endsWith("-") ? count : a;
        if (a < 1 || b > count || a > b) throw new Error(`Pages must be between 1 and ${count}.`);
        for (let p = a; p <= b; p++) out.push(p - 1);
    }
    return [...new Set(out)];
}

async function renderPage(doc: PDFDocumentProxy, index: number, dpi: number): Promise<HTMLCanvasElement> {
    const page = await doc.getPage(index + 1);
    const viewport = page.getViewport({ scale: dpi / 72 });
    if (viewport.width * viewport.height > 50_000_000) throw new Error("A page would be larger than 50 megapixels at this DPI; lower it.");
    const canvas = document.createElement("canvas");
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvas, canvasContext: ctx, viewport }).promise;
    page.cleanup();
    return canvas;
}

async function encode(c: HTMLCanvasElement, fmt: Fmt, q = 0.9): Promise<Uint8Array> {
    const blob = await new Promise<Blob | null>((ok) => c.toBlob(ok, `image/${fmt}`, fmt === "png" ? undefined : q));
    if (!blob || blob.type !== `image/${fmt}`) throw new Error(`This browser cannot export ${fmt.toUpperCase()}.`);
    return new Uint8Array(await blob.arrayBuffer());
}

function one(files: PdfInput[]): PdfInput {
    const f = files.find((x) => /\.pdf$/i.test(x.name) || x.type === "application/pdf") ?? files[0];
    if (!f) throw new Error("Choose a PDF file.");
    return f;
}

const EXT: Record<Fmt, string> = { png: "png", jpeg: "jpg", webp: "webp" };

export async function pdfToImages(files: PdfInput[], fields: Fields = {}, forced?: Fmt): Promise<PdfRenderResult> {
    const f = one(files);
    const doc = await openPdf(f.bytes, fields.password || undefined);
    try {
        const fmt: Fmt = forced ?? ((["png", "jpeg", "webp"].includes(fields.format) ? fields.format : "png") as Fmt);
        const dpi = Math.max(36, Math.min(600, num(fields, "dpi", 150)));
        const pages = pageList(fields.pages, doc.numPages);
        const images: { name: string; bytes: Uint8Array; mime: string }[] = [];
        for (const i of pages) {
            const c = await renderPage(doc, i, dpi);
            images.push({ name: `${stem(f.name)}-page-${String(i + 1).padStart(3, "0")}.${EXT[fmt]}`, bytes: await encode(c, fmt, num(fields, "quality", 90) / 100), mime: `image/${fmt}` });
        }
        const filesOut = images.length > 12 ? [{ name: `${stem(f.name)}-${EXT[fmt]}.zip`, bytes: zipSync(Object.fromEntries(images.map((x) => [x.name, x.bytes])), { level: 0 }), mime: "application/zip" }] : images;
        return { text: `${images.length} of ${doc.numPages} pages rendered at ${dpi} DPI as ${fmt.toUpperCase()}.`, files: filesOut };
    } finally {
        void doc.loadingTask.destroy();
    }
}

export const pdfToPng = (f: PdfInput[], x: Fields) => pdfToImages(f, x, "png");
export const pdfToJpg = (f: PdfInput[], x: Fields) => pdfToImages(f, x, "jpeg");
export const pdfToWebp = (f: PdfInput[], x: Fields) => pdfToImages(f, x, "webp");

export async function pdfToLongImage(files: PdfInput[], fields: Fields = {}): Promise<PdfRenderResult> {
    const f = one(files);
    const doc = await openPdf(f.bytes, fields.password || undefined);
    try {
        const dpi = Math.max(36, Math.min(300, num(fields, "dpi", 110)));
        const gap = Math.max(0, num(fields, "gap", 16));
        const canvases: HTMLCanvasElement[] = [];
        for (const i of pageList(fields.pages, doc.numPages)) canvases.push(await renderPage(doc, i, dpi));
        const W = Math.max(...canvases.map((c) => c.width));
        const H = canvases.reduce((s, c) => s + c.height, 0) + gap * (canvases.length - 1);
        if (H > 32000 || W * H > 120_000_000) throw new Error("The image would be too tall for browsers; choose fewer pages or a lower DPI.");
        const out = document.createElement("canvas");
        out.width = W;
        out.height = H;
        const ctx = out.getContext("2d")!;
        ctx.fillStyle = fields.background || "#e5e7eb";
        ctx.fillRect(0, 0, W, H);
        let y = 0;
        for (const c of canvases) {
            ctx.drawImage(c, (W - c.width) / 2, y);
            y += c.height + gap;
        }
        const fmt: Fmt = fields.format === "jpeg" ? "jpeg" : "png";
        return { text: `${canvases.length} pages stacked into ${W} × ${H} px.`, files: [{ name: `${stem(f.name)}-long.${EXT[fmt]}`, bytes: await encode(out, fmt, 0.9), mime: `image/${fmt}` }] };
    } finally {
        void doc.loadingTask.destroy();
    }
}

/** Replace every page with a picture of itself; optional scanner look and redaction boxes. */
async function rebuildAsImages(files: PdfInput[], fields: Fields, effect: (ctx: CanvasRenderingContext2D, c: HTMLCanvasElement, page: number) => void | Promise<void>, suffix: string, jpegQuality = 0.85): Promise<PdfRenderResult> {
    const f = one(files);
    const doc = await openPdf(f.bytes, fields.password || undefined);
    try {
        const dpi = Math.max(72, Math.min(300, num(fields, "dpi", 150)));
        const out = await PDFDocument.create();
        for (let i = 0; i < doc.numPages; i++) {
            const page = await doc.getPage(i + 1);
            const vp = page.getViewport({ scale: 1 });
            const c = await renderPage(doc, i, dpi);
            await effect(c.getContext("2d")!, c, i);
            const jpg = await encode(c, "jpeg", jpegQuality);
            const img = await out.embedJpg(jpg);
            const p = out.addPage([vp.width, vp.height]);
            p.drawImage(img, { x: 0, y: 0, width: vp.width, height: vp.height });
        }
        const bytes = await out.save();
        return { text: `${doc.numPages} pages rebuilt as ${dpi} DPI images. Text in the new file cannot be selected or copied.`, files: [{ name: `${stem(f.name)}-${suffix}.pdf`, bytes, mime: "application/pdf" }] };
    } finally {
        void doc.loadingTask.destroy();
    }
}

/** Rasterise every page at a DPI and JPEG quality; used by compress-to-size. */
export async function rasterizePdfAt(f: PdfInput, dpi: number, quality: number): Promise<Uint8Array> {
    const r = await rebuildAsImages([f], { dpi: String(dpi) }, () => {}, "x", quality);
    return r.files![0].bytes;
}

export const grayscalePdf = (files: PdfInput[], fields: Fields = {}) =>
    rebuildAsImages(files, fields, (ctx, c) => {
        const d = ctx.getImageData(0, 0, c.width, c.height);
        for (let i = 0; i < d.data.length; i += 4) {
            const l = 0.299 * d.data[i] + 0.587 * d.data[i + 1] + 0.114 * d.data[i + 2];
            d.data[i] = d.data[i + 1] = d.data[i + 2] = l;
        }
        ctx.putImageData(d, 0, 0);
    }, "grayscale", 0.88);

export const invertPdf = (files: PdfInput[], fields: Fields = {}) =>
    rebuildAsImages(files, fields, (ctx, c) => {
        const d = ctx.getImageData(0, 0, c.width, c.height);
        for (let i = 0; i < d.data.length; i += 4) {
            d.data[i] = 255 - d.data[i];
            d.data[i + 1] = 255 - d.data[i + 1];
            d.data[i + 2] = 255 - d.data[i + 2];
        }
        ctx.putImageData(d, 0, 0);
    }, "inverted", 0.88);

/** Text lines of each page, for comparisons. */
export async function pdfPageTexts(bytes: Uint8Array): Promise<string[][]> {
    const doc = await openPdf(bytes);
    try {
        return (await readPages(doc)).map((p) => p.lines.map(lineText).filter(Boolean));
    } finally {
        void doc.loadingTask.destroy();
    }
}

export const rasterizePdf = (files: PdfInput[], fields: Fields = {}) => rebuildAsImages(files, fields, () => {}, "flattened", 0.9);

export const scanEffect = (files: PdfInput[], fields: Fields = {}) =>
    rebuildAsImages(files, { dpi: "150", ...fields }, (ctx, c, page) => {
        const gray = fields.color !== "yes";
        const noise = num(fields, "noise", 12);
        const tilt = (num(fields, "tilt", 0.6) * ((page % 2 ? -1 : 1) * (0.5 + ((page * 37) % 10) / 20)) * Math.PI) / 180;
        const copy = document.createElement("canvas");
        copy.width = c.width;
        copy.height = c.height;
        copy.getContext("2d")!.drawImage(c, 0, 0);
        ctx.fillStyle = "#f4f2ec";
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.save();
        ctx.translate(c.width / 2, c.height / 2);
        ctx.rotate(tilt);
        ctx.filter = `${gray ? "grayscale(1) " : ""}contrast(1.15) brightness(1.02) blur(0.4px)`;
        ctx.drawImage(copy, -c.width / 2, -c.height / 2);
        ctx.restore();
        ctx.filter = "none";
        const data = ctx.getImageData(0, 0, c.width, c.height);
        let seed = 1234 + page;
        const rand = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff) - 0.5;
        for (let i = 0; i < data.data.length; i += 4) {
            const n = rand() * noise;
            data.data[i] += n;
            data.data[i + 1] += n;
            data.data[i + 2] += n;
        }
        ctx.putImageData(data, 0, 0);
    }, "scanned", 0.72);

/* ---------- text extraction ---------- */

interface Line {
    y: number;
    size: number;
    items: { x: number; w: number; text: string; size: number; bold: boolean }[];
}

export interface PageText {
    lines: Line[];
    width: number;
    height: number;
}

/** Group pdf.js text items into lines (same baseline), sorted top to bottom and left to right. */
export function groupLines(items: { str: string; transform: number[]; width: number; height: number; fontName?: string }[], bold: Set<string> = new Set()): Line[] {
    const lines: Line[] = [];
    for (const it of items) {
        if (!it.str) continue;
        const size = Math.hypot(it.transform[2], it.transform[3]) || it.height || 10;
        const x = it.transform[4], y = it.transform[5];
        let line = lines.find((l) => Math.abs(l.y - y) < size * 0.4);
        if (!line) {
            line = { y, size, items: [] };
            lines.push(line);
        }
        line.items.push({ x, w: it.width, text: it.str, size, bold: bold.has(it.fontName ?? "") || /bold|black|heavy/i.test(it.fontName ?? "") });
        line.size = Math.max(line.size, size);
    }
    lines.sort((a, b) => b.y - a.y);
    for (const l of lines) l.items.sort((a, b) => a.x - b.x);
    return lines;
}

export function lineText(l: Line): string {
    let s = "";
    let end = -Infinity;
    for (const it of l.items) {
        if (s && it.x - end > it.size * 0.2 && !s.endsWith(" ") && !it.text.startsWith(" ")) s += " ";
        s += it.text;
        end = it.x + it.w;
    }
    return s.replace(/\s+/g, " ").trim();
}

async function readPages(doc: PDFDocumentProxy): Promise<PageText[]> {
    const pages: PageText[] = [];
    for (let i = 1; i <= doc.numPages; i++) {
        const page = await doc.getPage(i);
        const vp = page.getViewport({ scale: 1 });
        const content = await page.getTextContent();
        const styles = content.styles as Record<string, { fontFamily?: string }>;
        const bold = new Set(Object.entries(styles).filter(([, s]) => /bold|black|heavy/i.test(s.fontFamily ?? "")).map(([k]) => k));
        pages.push({ lines: groupLines((content.items as TextItem[]).filter((x) => "str" in x), bold), width: vp.width, height: vp.height });
        page.cleanup();
    }
    return pages;
}

/** Body text size = the most common line size, weighted by characters. */
function bodySize(pages: PageText[]): number {
    const counts = new Map<number, number>();
    for (const p of pages) for (const l of p.lines) counts.set(Math.round(l.size), (counts.get(Math.round(l.size)) ?? 0) + lineText(l).length);
    return [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 11;
}

export interface Block {
    kind: "h1" | "h2" | "h3" | "p" | "li";
    text: string;
}

/** Turn positioned lines into headings, paragraphs and list items. */
export function toBlocks(pages: PageText[]): Block[] {
    const body = bodySize(pages);
    const blocks: Block[] = [];
    for (const p of pages) {
        let prev: Line | null = null;
        for (const l of p.lines) {
            const text = lineText(l);
            if (!text) continue;
            // Skip lone page numbers in the top or bottom margin.
            if (/^\d{1,4}$/.test(text) && (l.y < p.height * 0.08 || l.y > p.height * 0.92)) continue;
            const ratio = l.size / body;
            const allBold = l.items.every((i) => i.bold);
            const kind: Block["kind"] = ratio > 1.6 ? "h1" : ratio > 1.3 ? "h2" : ratio > 1.12 || (allBold && text.length < 80) ? "h3" : /^([•●▪◦\-–*]|\d+[.)])\s/.test(text) ? "li" : "p";
            const last = blocks[blocks.length - 1];
            const gap = prev ? prev.y - l.y : Infinity;
            if (kind === "p" && last?.kind === "p" && gap < l.size * 1.7) {
                last.text = last.text.endsWith("-") ? last.text.slice(0, -1) + text : `${last.text} ${text}`;
            } else if (kind.startsWith("h") && last?.kind === kind && gap < l.size * 1.5) last.text += ` ${text}`;
            else blocks.push({ kind, text: kind === "li" ? text.replace(/^([•●▪◦\-–*]|\d+[.)])\s+/, "") : text });
            prev = l;
        }
    }
    return blocks;
}

const escHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function blocksToMarkdown(blocks: Block[]): string {
    return blocks.map((b, i) => (b.kind === "h1" ? `# ${b.text}` : b.kind === "h2" ? `## ${b.text}` : b.kind === "h3" ? `### ${b.text}` : b.kind === "li" ? `- ${b.text}${blocks[i + 1]?.kind === "li" ? "" : "\n"}` : `${b.text}\n`)).join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

export function blocksToHtml(blocks: Block[], title: string): string {
    const body: string[] = [];
    let inList = false;
    for (const b of blocks) {
        if (b.kind === "li" && !inList) {
            body.push("<ul>");
            inList = true;
        }
        if (b.kind !== "li" && inList) {
            body.push("</ul>");
            inList = false;
        }
        body.push(b.kind === "li" ? `  <li>${escHtml(b.text)}</li>` : `<${b.kind}>${escHtml(b.text)}</${b.kind}>`);
    }
    if (inList) body.push("</ul>");
    return `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${escHtml(title)}</title>\n<style>body{max-width:46rem;margin:2rem auto;padding:0 1rem;font:16px/1.6 system-ui,sans-serif;color:#111}h1,h2,h3{line-height:1.25}</style>\n</head>\n<body>\n${body.join("\n")}\n</body>\n</html>\n`;
}

async function blocksOf(files: PdfInput[], fields: Fields): Promise<{ f: PdfInput; blocks: Block[]; pages: PageText[] }> {
    const f = one(files);
    const doc = await openPdf(f.bytes, fields.password || undefined);
    try {
        const pages = await readPages(doc);
        const blocks = toBlocks(pages);
        if (!blocks.length) throw new Error("No text was found; this PDF is probably scanned images.");
        return { f, blocks, pages };
    } finally {
        void doc.loadingTask.destroy();
    }
}

export async function pdfToMarkdown(files: PdfInput[], fields: Fields = {}): Promise<PdfRenderResult> {
    const { f, blocks } = await blocksOf(files, fields);
    const md = blocksToMarkdown(blocks);
    return { text: md.length > 100_000 ? `${md.slice(0, 100_000)}\n\n[Preview truncated]` : md, files: [{ name: `${stem(f.name)}.md`, bytes: strToU8(md), mime: "text/markdown" }] };
}

export async function pdfToHtml(files: PdfInput[], fields: Fields = {}): Promise<PdfRenderResult> {
    const { f, blocks } = await blocksOf(files, fields);
    const html = blocksToHtml(blocks, stem(f.name));
    return { text: `${blocks.length} blocks converted to semantic HTML.`, files: [{ name: `${stem(f.name)}.html`, bytes: strToU8(html), mime: "text/html" }] };
}

/** Cluster a page's lines into table rows and columns by x positions. */
export function linesToTable(lines: Line[]): string[][] {
    const multi = lines.filter((l) => l.items.length >= 2);
    if (!multi.length) return [];
    const starts: number[] = [];
    for (const l of multi) for (const it of l.items) starts.push(it.x);
    starts.sort((a, b) => a - b);
    const cols: number[] = [];
    for (const x of starts) if (!cols.length || x - cols[cols.length - 1] > 12) cols.push(x);
    return multi.map((l) => {
        const row = new Array(cols.length).fill("");
        for (const it of l.items) {
            let c = 0;
            for (let k = 0; k < cols.length; k++) if (it.x >= cols[k] - 6) c = k;
            row[c] = (row[c] ? `${row[c]} ` : "") + it.text.trim();
        }
        return row;
    }).filter((r) => r.some(Boolean));
}

const csvCell = (s: string) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);

export async function pdfTables(files: PdfInput[], fields: Fields = {}): Promise<PdfRenderResult> {
    const f = one(files);
    const doc = await openPdf(f.bytes, fields.password || undefined);
    try {
        const pages = await readPages(doc);
        const wanted = pageList(fields.pages, pages.length);
        const rows: string[][] = [];
        for (const i of wanted) {
            const t = linesToTable(pages[i].lines);
            if (t.length && rows.length && fields.separate === "yes") rows.push([]);
            rows.push(...t);
        }
        if (!rows.length) throw new Error("No table-like rows were found. Scanned PDFs have no text to extract.");
        const width = Math.max(...rows.map((r) => r.length));
        const csv = rows.map((r) => [...r, ...new Array(width - r.length).fill("")].map(csvCell).join(",")).join("\n");
        const preview = rows.slice(0, 15).map((r) => r.join(" | ")).join("\n");
        return { text: `${rows.length} rows × ${width} columns.\n\n${preview}${rows.length > 15 ? "\n…" : ""}`, files: [{ name: `${stem(f.name)}.csv`, bytes: strToU8(csv), mime: "text/csv" }] };
    } finally {
        void doc.loadingTask.destroy();
    }
}

/* ---------- EPUB / DOCX ---------- */

export function buildEpub(title: string, chapters: { title: string; html: string }[]): Uint8Array {
    const id = `urn:uuid:${crypto.randomUUID()}`;
    const files: Record<string, Uint8Array | [Uint8Array, { level: 0 }]> = {
        mimetype: [strToU8("application/epub+zip"), { level: 0 }],
        "META-INF/container.xml": strToU8(`<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>`),
    };
    const items = chapters.map((c, i) => ({ id: `c${i + 1}`, href: `c${i + 1}.xhtml`, ...c }));
    for (const it of items) files[`OEBPS/${it.href}`] = strToU8(`<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml"><head><title>${escHtml(it.title)}</title></head><body>${it.html}</body></html>`);
    files["OEBPS/nav.xhtml"] = strToU8(`<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>Contents</title></head><body><nav epub:type="toc"><ol>${items.map((it) => `<li><a href="${it.href}">${escHtml(it.title)}</a></li>`).join("")}</ol></nav></body></html>`);
    files["OEBPS/content.opf"] = strToU8(`<?xml version="1.0" encoding="utf-8"?>\n<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="id"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="id">${id}</dc:identifier><dc:title>${escHtml(title)}</dc:title><dc:language>en</dc:language><meta property="dcterms:modified">${new Date().toISOString().slice(0, 19)}Z</meta></metadata><manifest><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>${items.map((it) => `<item id="${it.id}" href="${it.href}" media-type="application/xhtml+xml"/>`).join("")}</manifest><spine>${items.map((it) => `<itemref idref="${it.id}"/>`).join("")}</spine></package>`);
    return zipSync(files);
}

export async function pdfToEpub(files: PdfInput[], fields: Fields = {}): Promise<PdfRenderResult> {
    const { f, blocks } = await blocksOf(files, fields);
    const chapters: { title: string; html: string }[] = [];
    for (const b of blocks) {
        if ((b.kind === "h1" || b.kind === "h2") && (!chapters.length || chapters[chapters.length - 1].html.length > 400)) chapters.push({ title: b.text, html: `<h1>${escHtml(b.text)}</h1>` });
        else {
            if (!chapters.length) chapters.push({ title: stem(f.name), html: "" });
            chapters[chapters.length - 1].html += b.kind === "li" ? `<p>• ${escHtml(b.text)}</p>` : `<${b.kind === "h1" || b.kind === "h2" ? "h2" : b.kind}>${escHtml(b.text)}</${b.kind === "h1" || b.kind === "h2" ? "h2" : b.kind}>`;
        }
    }
    const title = fields.title?.trim() || stem(f.name);
    return { text: `${chapters.length} chapters, ${blocks.length} blocks.`, files: [{ name: `${stem(f.name)}.epub`, bytes: buildEpub(title, chapters), mime: "application/epub+zip" }] };
}

const xmlEsc = (s: string) => escHtml(s).replace(/"/g, "&quot;");

export function buildDocx(blocks: Block[]): Uint8Array {
    const para = (b: Block) => {
        const style = b.kind === "h1" ? "Heading1" : b.kind === "h2" ? "Heading2" : b.kind === "h3" ? "Heading3" : b.kind === "li" ? "ListParagraph" : null;
        const text = b.kind === "li" ? `• ${b.text}` : b.text;
        return `<w:p>${style ? `<w:pPr><w:pStyle w:val="${style}"/></w:pPr>` : ""}<w:r><w:t xml:space="preserve">${xmlEsc(text)}</w:t></w:r></w:p>`;
    };
    const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
    const heading = (id: string, name: string, size: number) => `<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${name}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="240" w:after="120"/><w:outlineLvl w:val="${Number(id.slice(-1)) - 1}"/></w:pPr><w:rPr><w:b/><w:sz w:val="${size}"/></w:rPr></w:style>`;
    return zipSync({
        "[Content_Types].xml": strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`),
        "_rels/.rels": strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`),
        "word/_rels/document.xml.rels": strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`),
        "word/styles.xml": strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles ${W}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:sz w:val="22"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="160" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>${heading("Heading1", "heading 1", 36)}${heading("Heading2", "heading 2", 30)}${heading("Heading3", "heading 3", 26)}<w:style w:type="paragraph" w:styleId="ListParagraph"><w:name w:val="List Paragraph"/><w:basedOn w:val="Normal"/><w:pPr><w:ind w:left="720"/></w:pPr></w:style></w:styles>`),
        "word/document.xml": strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ${W}><w:body>${blocks.map(para).join("")}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440"/></w:sectPr></w:body></w:document>`),
    });
}

export async function pdfToDocx(files: PdfInput[], fields: Fields = {}): Promise<PdfRenderResult> {
    const { f, blocks } = await blocksOf(files, fields);
    return { text: `${blocks.length} paragraphs and headings converted. Layout, images and tables are not kept; the text is editable in Word, LibreOffice or Google Docs.`, files: [{ name: `${stem(f.name)}.docx`, bytes: buildDocx(blocks), mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" }] };
}

/** One slide per page, each holding the rendered page as a full-slide picture. */
export async function pdfToPptx(files: PdfInput[], fields: Fields = {}): Promise<PdfRenderResult> {
    const f = one(files);
    const doc = await openPdf(f.bytes, fields.password || undefined);
    try {
        const first = (await doc.getPage(1)).getViewport({ scale: 1 });
        const EMU = 12700;
        const cx = Math.round(first.width * EMU), cy = Math.round(first.height * EMU);
        const zip: Record<string, Uint8Array> = {};
        const P = 'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"';
        const n = doc.numPages;
        for (let i = 0; i < n; i++) {
            const c = await renderPage(doc, i, num(fields, "dpi", 150));
            zip[`ppt/media/page${i + 1}.jpg`] = await encode(c, "jpeg", 0.88);
            zip[`ppt/slides/slide${i + 1}.xml`] = strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:sld ${P}><p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/><p:pic><p:nvPicPr><p:cNvPr id="2" name="Page ${i + 1}"/><p:cNvPicPr/><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="rId2"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic></p:spTree></p:cSld></p:sld>`);
            zip[`ppt/slides/_rels/slide${i + 1}.xml.rels`] = strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/page${i + 1}.jpg"/></Relationships>`);
        }
        const rel = (id: string, type: string, target: string) => `<Relationship Id="${id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/${type}" Target="${target}"/>`;
        zip["[Content_Types].xml"] = strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="jpg" ContentType="image/jpeg"/><Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/><Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/><Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/><Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>${Array.from({ length: n }, (_, i) => `<Override PartName="/ppt/slides/slide${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`).join("")}</Types>`);
        zip["_rels/.rels"] = strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${rel("rId1", "officeDocument", "ppt/presentation.xml")}</Relationships>`);
        zip["ppt/presentation.xml"] = strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:presentation ${P}><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>${Array.from({ length: n }, (_, i) => `<p:sldId id="${256 + i}" r:id="rId${i + 3}"/>`).join("")}</p:sldIdLst><p:sldSz cx="${cx}" cy="${cy}"/><p:notesSz cx="${cy}" cy="${cx}"/></p:presentation>`);
        zip["ppt/_rels/presentation.xml.rels"] = strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${rel("rId1", "slideMaster", "slideMasters/slideMaster1.xml")}${rel("rId2", "theme", "theme/theme1.xml")}${Array.from({ length: n }, (_, i) => rel(`rId${i + 3}`, "slide", `slides/slide${i + 1}.xml`)).join("")}</Relationships>`);
        const emptyTree = `<p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/></p:spTree></p:cSld>`;
        zip["ppt/slideMasters/slideMaster1.xml"] = strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:sldMaster ${P}>${emptyTree}<p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst></p:sldMaster>`);
        zip["ppt/slideMasters/_rels/slideMaster1.xml.rels"] = strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${rel("rId1", "slideLayout", "../slideLayouts/slideLayout1.xml")}${rel("rId2", "theme", "../theme/theme1.xml")}</Relationships>`);
        zip["ppt/slideLayouts/slideLayout1.xml"] = strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:sldLayout ${P} type="blank">${emptyTree}</p:sldLayout>`);
        zip["ppt/slideLayouts/_rels/slideLayout1.xml.rels"] = strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${rel("rId1", "slideMaster", "../slideMasters/slideMaster1.xml")}</Relationships>`);
        const clr = (name: string, hexv: string) => `<a:${name}><a:srgbClr val="${hexv}"/></a:${name}>`;
        zip["ppt/theme/theme1.xml"] = strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Office"><a:themeElements><a:clrScheme name="Office">${clr("dk1", "000000")}${clr("lt1", "FFFFFF")}${clr("dk2", "44546A")}${clr("lt2", "E7E6E6")}${clr("accent1", "4472C4")}${clr("accent2", "ED7D31")}${clr("accent3", "A5A5A5")}${clr("accent4", "FFC000")}${clr("accent5", "5B9BD5")}${clr("accent6", "70AD47")}${clr("hlink", "0563C1")}${clr("folHlink", "954F72")}</a:clrScheme><a:fontScheme name="Office"><a:majorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont><a:minorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme><a:fmtScheme name="Office"><a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst><a:lnStyleLst><a:ln w="6350"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="12700"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="19050"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst></a:fmtScheme></a:themeElements></a:theme>`);
        return { text: `${n} slides, one per page, sized to the first page.`, files: [{ name: `${stem(f.name)}.pptx`, bytes: zipSync(zip, { level: 6 }), mime: "application/vnd.openxmlformats-officedocument.presentationml.presentation" }] };
    } finally {
        void doc.loadingTask.destroy();
    }
}

/* ---------- redaction ---------- */

export async function redactPdf(files: PdfInput[], fields: Fields = {}): Promise<PdfRenderResult> {
    const terms = (fields.terms ?? "").split(/\r?\n|,/).map((t) => t.trim()).filter(Boolean);
    const patterns: RegExp[] = terms.map((t) => new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"));
    if (fields.emails === "yes") patterns.push(/[\w.+-]+@[\w-]+\.[\w.-]+/);
    if (fields.phones === "yes") patterns.push(/\+?\d[\d\s().-]{7,}\d/);
    if (!patterns.length) throw new Error("Enter words to black out, or turn on email or phone redaction.");
    const f = one(files);
    const doc = await openPdf(f.bytes, fields.password || undefined);
    const boxes = new Map<number, { x: number; y: number; w: number; h: number }[]>();
    let hits = 0;
    try {
        for (let i = 0; i < doc.numPages; i++) {
            const page = await doc.getPage(i + 1);
            const vp = page.getViewport({ scale: 1 });
            const content = await page.getTextContent();
            for (const it of content.items as TextItem[]) {
                if (!("str" in it) || !it.str) continue;
                for (const re of patterns) {
                    const g = new RegExp(re.source, "gi");
                    let m: RegExpExecArray | null;
                    while ((m = g.exec(it.str))) {
                        const size = Math.hypot(it.transform[2], it.transform[3]) || 10;
                        const per = it.width / Math.max(1, it.str.length);
                        const x = it.transform[4] + per * m.index, w = per * m[0].length;
                        const y = vp.height - it.transform[5] - size * 0.85;
                        const list = boxes.get(i) ?? [];
                        list.push({ x: x - 1, y: y - 1, w: w + 2, h: size * 1.15 + 2 });
                        boxes.set(i, list);
                        hits++;
                        if (!m[0]) g.lastIndex++;
                    }
                }
            }
        }
    } finally {
        void doc.loadingTask.destroy();
    }
    if (!hits) return { text: "Nothing matched, so the PDF was not changed." };
    const dpi = Math.max(72, Math.min(300, num(fields, "dpi", 200)));
    const k = dpi / 72;
    const res = await rebuildAsImages(files, { dpi: String(dpi), password: fields.password }, (ctx, _c, page) => {
        ctx.fillStyle = "#000000";
        for (const b of boxes.get(page) ?? []) ctx.fillRect(b.x * k, b.y * k, b.w * k, b.h * k);
    }, "redacted", 0.9);
    return { ...res, text: `${hits} matches blacked out on ${boxes.size} pages. Every page was flattened to an image, so the hidden text is gone from the file, not just covered.` };
}

/* ---------- read aloud helper ---------- */

export async function pdfPlainText(bytes: Uint8Array, password?: string): Promise<string[]> {
    const doc = await openPdf(bytes, password);
    try {
        const pages = await readPages(doc);
        return toBlocks(pages).map((b) => b.text);
    } finally {
        void doc.loadingTask.destroy();
    }
}
