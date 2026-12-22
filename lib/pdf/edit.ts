/** PDF tools built on pdf-lib: passwords, signatures, letterheads, bookmarks, page organising and HTML/DOCX/PPTX/HEIC to PDF. */

import { strFromU8, unzipSync, zipSync } from "fflate";
import { degrees, PDFArray, PDFDict, PDFDocument, PDFHexString, PDFName, PDFNull, PDFNumber, PDFRef, type PDFPage } from "pdf-lib";
import { decryptPdf, encryptPdf, isEncrypted, PERMISSIONS } from "./security";

export interface PdfIn {
    name: string;
    bytes: Uint8Array;
    type?: string;
}

export interface PdfOut {
    text?: string;
    files?: { name: string; bytes: Uint8Array; mime: string }[];
}

type Fields = Record<string, string>;
const stem = (n: string) => n.replace(/\.[^.]+$/, "") || "document";
const PDF = "application/pdf";
const pdfFile = (name: string, bytes: Uint8Array) => ({ name, bytes, mime: PDF });

function pdfOf(files: PdfIn[]): PdfIn {
    const f = files.find((x) => /\.pdf$/i.test(x.name) || x.type === PDF);
    if (!f) throw new Error("Choose a PDF file.");
    return f;
}

async function load(f: PdfIn): Promise<PDFDocument> {
    try {
        return await PDFDocument.load(f.bytes, { updateMetadata: false });
    } catch (e) {
        if (/encrypt/i.test((e as Error).message)) throw new Error(`${f.name} is password-protected. Unlock it first.`);
        throw new Error(`${f.name} is not a readable PDF.`);
    }
}

/* ---------- passwords ---------- */

const allowFrom = (f: Fields) => Object.fromEntries(Object.keys(PERMISSIONS).map((k) => [k, f[k] !== "no"])) as Partial<Record<keyof typeof PERMISSIONS, boolean>>;

export async function protectPdf(files: PdfIn[], fields: Fields = {}): Promise<PdfOut> {
    const f = pdfOf(files);
    const user = fields.password ?? "";
    if (user.length < 4) throw new Error("Use a password of at least 4 characters.");
    if (fields.confirm !== undefined && fields.confirm !== user) throw new Error("The two passwords do not match.");
    if (await isEncrypted(f.bytes)) throw new Error("This PDF already has a password. Use Change PDF Password instead.");
    const bytes = await encryptPdf(f.bytes, user, fields.owner || "", allowFrom(fields));
    return { text: "Protected with AES-128 encryption. The password is needed to open the file; keep it safe, it cannot be recovered.", files: [pdfFile(`${stem(f.name)}-protected.pdf`, bytes)] };
}

export async function restrictPermissions(files: PdfIn[], fields: Fields = {}): Promise<PdfOut> {
    const f = pdfOf(files);
    const owner = fields.owner ?? "";
    if (owner.length < 4) throw new Error("Set an owner password of at least 4 characters; it is needed to lift the limits later.");
    if (await isEncrypted(f.bytes)) throw new Error("This PDF is already encrypted. Unlock it first.");
    const allow = allowFrom(fields);
    const bytes = await encryptPdf(f.bytes, "", owner, allow);
    const blocked = Object.entries(allow).filter(([, v]) => !v).map(([k]) => k);
    return { text: `The PDF opens without a password but asks readers to block: ${blocked.length ? blocked.join(", ") : "nothing"}. Viewers that respect PDF permissions (Acrobat, Chrome, Preview) enforce this.`, files: [pdfFile(`${stem(f.name)}-restricted.pdf`, bytes)] };
}

async function unlockBytes(f: PdfIn, password: string): Promise<{ bytes: Uint8Array; flattened: boolean }> {
    try {
        return { bytes: await decryptPdf(f.bytes, password), flattened: false };
    } catch (e) {
        if ((e as Error).message !== "COMPRESSED") throw e;
        const { rasterizePdf } = await import("./render");
        const res = await rasterizePdf([f], { password, dpi: "200" });
        return { bytes: res.files![0].bytes, flattened: true };
    }
}

export async function unlockPdf(files: PdfIn[], fields: Fields = {}): Promise<PdfOut> {
    const f = pdfOf(files);
    if (!(await isEncrypted(f.bytes))) throw new Error("This PDF is not password-protected.");
    const { bytes, flattened } = await unlockBytes(f, fields.password ?? "");
    return { text: flattened ? "Unlocked. This file stores its objects in compressed streams, so pages were rebuilt as 200 DPI images; text is no longer selectable." : "Unlocked: the password and permission limits are removed. Only use this on files you are allowed to open.", files: [pdfFile(`${stem(f.name)}-unlocked.pdf`, bytes)] };
}

export async function changePdfPassword(files: PdfIn[], fields: Fields = {}): Promise<PdfOut> {
    const f = pdfOf(files);
    const next = fields.newPassword ?? "";
    if (next && next.length < 4) throw new Error("Use a new password of at least 4 characters, or leave it empty to remove the password.");
    const { bytes, flattened } = (await isEncrypted(f.bytes)) ? await unlockBytes(f, fields.password ?? "") : { bytes: f.bytes, flattened: false };
    const out = next ? await encryptPdf(bytes, next, fields.owner || "", {}) : bytes;
    return { text: `${next ? "Password changed (AES-128)." : "Password removed."}${flattened ? " Pages were rebuilt as images because the original used compressed object streams." : ""}`, files: [pdfFile(`${stem(f.name)}-${next ? "new-password" : "unlocked"}.pdf`, out)] };
}

/* ---------- signatures and letterheads ---------- */

const POS: Record<string, [number, number]> = { "bottom-right": [1, 0], "bottom-left": [0, 0], "bottom-center": [0.5, 0], "top-right": [1, 1], "top-left": [0, 1], center: [0.5, 0.5] };

function pagesFor(spec: string | undefined, count: number): number[] {
    const s = (spec ?? "last").trim().toLowerCase();
    if (s === "all") return Array.from({ length: count }, (_, i) => i);
    if (s === "last") return [count - 1];
    if (s === "first") return [0];
    return [...new Set(s.split(/[,\s]+/).filter(Boolean).flatMap((part) => {
        const m = /^(\d+)(?:-(\d+))?$/.exec(part);
        if (!m) throw new Error(`"${part}" is not a page number.`);
        const a = Number(m[1]), b = Number(m[2] ?? m[1]);
        if (a < 1 || b > count || a > b) throw new Error(`Pages must be between 1 and ${count}.`);
        return Array.from({ length: b - a + 1 }, (_, i) => a + i - 1);
    }))];
}

export async function signPdf(files: PdfIn[], fields: Fields = {}): Promise<PdfOut> {
    const f = pdfOf(files);
    const sig = files.find((x) => x !== f && /^image\/(png|jpeg)$|\.(png|jpe?g)$/i.test(x.type || x.name));
    if (!sig) throw new Error("Add your signature as a PNG (transparent background works best) or JPG image.");
    const doc = await load(f);
    const img = /png/i.test(sig.type || sig.name) ? await doc.embedPng(sig.bytes) : await doc.embedJpg(sig.bytes);
    const targets = pagesFor(fields.pages, doc.getPageCount());
    const widthPct = Math.max(5, Math.min(80, Number(fields.size) || 25)) / 100;
    const [fx, fy] = POS[fields.position || "bottom-right"] ?? POS["bottom-right"];
    const margin = Number(fields.margin) || 36;
    const dateText = fields.date === "yes" ? new Date().toISOString().slice(0, 10) : "";
    const font = dateText || fields.name ? await doc.embedFont("Helvetica") : null;
    for (const i of targets) {
        const page = doc.getPage(i);
        const { width, height } = page.getSize();
        const w = width * widthPct, h = (w / img.width) * img.height;
        const x = margin + (width - w - margin * 2) * fx, y = margin + 14 + (height - h - margin * 2 - 14) * fy;
        page.drawImage(img, { x, y, width: w, height: h });
        const caption = [fields.name?.trim(), dateText].filter(Boolean).join("  ·  ");
        if (caption && font) page.drawText(caption, { x, y: y - 12, size: 9, font });
    }
    return { text: `Signature placed on ${targets.length === 1 ? `page ${targets[0] + 1}` : `${targets.length} pages`}. This is a visible signature image, not a certificate-based digital signature.`, files: [pdfFile(`${stem(f.name)}-signed.pdf`, await doc.save())] };
}

export async function letterheadOverlay(files: PdfIn[], fields: Fields = {}): Promise<PdfOut> {
    const pdfs = files.filter((x) => /\.pdf$/i.test(x.name) || x.type === PDF);
    if (pdfs.length < 2) throw new Error("Choose the document first, then the letterhead PDF.");
    const [docFile, headFile] = pdfs;
    const doc = await load(docFile);
    const head = await load(headFile);
    const [first] = await doc.embedPdf(head, [0]);
    const rest = head.getPageCount() > 1 ? (await doc.embedPdf(head, [1]))[0] : first;
    const which = fields.pages || "all";
    const behind = fields.layer !== "over";
    doc.getPages().forEach((page: PDFPage, i) => {
        if (which === "first" && i > 0) return;
        const emb = i === 0 ? first : rest;
        const { width, height } = page.getSize();
        if (behind) {
            // Draw first, then move the page's original content after it so the letterhead sits underneath.
            page.drawPage(emb, { x: 0, y: 0, width, height });
            const contents = page.node.Contents();
            if (contents instanceof PDFArray && contents.size() > 1) {
                const last = contents.get(contents.size() - 1);
                const items = [last, ...Array.from({ length: contents.size() - 1 }, (_, k) => contents.get(k))];
                page.node.set(PDFName.of("Contents"), doc.context.obj(items));
            }
        } else page.drawPage(emb, { x: 0, y: 0, width, height });
    });
    return { text: `Letterhead applied ${behind ? "behind" : "over"} ${which === "first" ? "the first page" : "every page"}${head.getPageCount() > 1 ? " (its page 2 on following pages)" : ""}.`, files: [pdfFile(`${stem(docFile.name)}-letterhead.pdf`, await doc.save())] };
}

/* ---------- bookmarks ---------- */

export interface Bookmark {
    title: string;
    page: number;
    children: Bookmark[];
}

/** Parse lines like "Chapter 1 | 3" with two-space or tab indents for nesting. */
export function parseBookmarks(text: string, count: number): Bookmark[] {
    const root: Bookmark[] = [];
    const stack: { level: number; list: Bookmark[] }[] = [{ level: -1, list: root }];
    for (const raw of text.split(/\r?\n/)) {
        if (!raw.trim()) continue;
        const level = Math.floor((/^[\t ]*/.exec(raw)![0].replace(/\t/g, "  ").length) / 2);
        const m = /^(.*?)\s*(?:\||\.{2,}|\t)\s*(\d+)\s*$/.exec(raw.trim()) ?? /^(.*\S)\s+(\d+)$/.exec(raw.trim());
        if (!m) throw new Error(`"${raw.trim()}" needs a page number, like: Introduction | 2`);
        const page = Number(m[2]);
        if (page < 1 || page > count) throw new Error(`"${m[1]}" points to page ${page}, but the PDF has ${count} pages.`);
        const item = { title: m[1].trim(), page: page - 1, children: [] };
        while (stack[stack.length - 1].level >= level) stack.pop();
        stack[stack.length - 1].list.push(item);
        stack.push({ level, list: item.children });
    }
    if (!root.length) throw new Error("Add at least one bookmark line, like: Introduction | 1");
    return root;
}

function writeOutline(doc: PDFDocument, items: Bookmark[]): void {
    const pages = doc.getPages();
    const outlineRef = doc.context.nextRef();
    const count = (list: Bookmark[]): number => list.reduce((s, b) => s + 1 + count(b.children), 0);
    const build = (list: Bookmark[], parent: PDFRef): PDFRef[] => {
        const refs = list.map(() => doc.context.nextRef());
        list.forEach((b, i) => {
            const kids = b.children.length ? build(b.children, refs[i]) : [];
            const dict = doc.context.obj({}) as PDFDict;
            dict.set(PDFName.of("Title"), PDFHexString.fromText(b.title));
            dict.set(PDFName.of("Parent"), parent);
            dict.set(PDFName.of("Dest"), doc.context.obj([pages[b.page].ref, PDFName.of("XYZ"), PDFNull, PDFNull, PDFNull]));
            if (i > 0) dict.set(PDFName.of("Prev"), refs[i - 1]);
            if (i < list.length - 1) dict.set(PDFName.of("Next"), refs[i + 1]);
            if (kids.length) {
                dict.set(PDFName.of("First"), kids[0]);
                dict.set(PDFName.of("Last"), kids[kids.length - 1]);
                dict.set(PDFName.of("Count"), PDFNumber.of(-count(b.children)));
            }
            doc.context.assign(refs[i], dict);
        });
        return refs;
    };
    const top = build(items, outlineRef);
    const outlines = doc.context.obj({ Type: "Outlines" }) as PDFDict;
    outlines.set(PDFName.of("First"), top[0]);
    outlines.set(PDFName.of("Last"), top[top.length - 1]);
    outlines.set(PDFName.of("Count"), PDFNumber.of(count(items)));
    doc.context.assign(outlineRef, outlines);
    doc.catalog.set(PDFName.of("Outlines"), outlineRef);
    doc.catalog.set(PDFName.of("PageMode"), PDFName.of("UseOutlines"));
}

export async function editBookmarks(files: PdfIn[], fields: Fields = {}): Promise<PdfOut> {
    const f = pdfOf(files);
    const doc = await load(f);
    const items = parseBookmarks(fields.bookmarks ?? "", doc.getPageCount());
    writeOutline(doc, items);
    const lines: string[] = [];
    const show = (list: Bookmark[], d: number) => list.forEach((b) => {
        lines.push(`${"  ".repeat(d)}${b.title} → page ${b.page + 1}`);
        show(b.children, d + 1);
    });
    show(items, 0);
    return { text: `Bookmarks written (existing ones replaced):\n${lines.join("\n")}`, files: [pdfFile(`${stem(f.name)}-bookmarked.pdf`, await doc.save())] };
}

/** Read the top-level outline as [title, zero-based page] using pdf.js, which resolves named destinations. */
async function topBookmarks(bytes: Uint8Array): Promise<{ title: string; page: number }[]> {
    const { openPdf } = await import("./render");
    const doc = await openPdf(bytes);
    try {
        const outline = (await doc.getOutline()) ?? [];
        const out: { title: string; page: number }[] = [];
        for (const item of outline) {
            let dest = item.dest;
            if (typeof dest === "string") dest = await doc.getDestination(dest);
            if (!Array.isArray(dest) || !dest[0]) continue;
            const page = typeof dest[0] === "number" ? dest[0] : await doc.getPageIndex(dest[0]);
            out.push({ title: item.title, page });
        }
        return out.sort((a, b) => a.page - b.page);
    } finally {
        void doc.loadingTask.destroy();
    }
}

export function splitRanges(marks: { title: string; page: number }[], count: number): { title: string; from: number; to: number }[] {
    const starts = marks.filter((m, i) => i === 0 || m.page !== marks[i - 1].page);
    const ranges = starts.map((m, i) => ({ title: m.title, from: m.page, to: (starts[i + 1]?.page ?? count) - 1 }));
    if (ranges.length && ranges[0].from > 0) ranges.unshift({ title: "Front matter", from: 0, to: ranges[0].from - 1 });
    return ranges.filter((r) => r.to >= r.from);
}

export async function splitByBookmarks(files: PdfIn[]): Promise<PdfOut> {
    const f = pdfOf(files);
    const src = await load(f);
    const marks = await topBookmarks(f.bytes);
    if (!marks.length) throw new Error("This PDF has no bookmarks. Add them with PDF Bookmarks Editor first.");
    const ranges = splitRanges(marks, src.getPageCount());
    const zip: Record<string, Uint8Array> = {};
    const outFiles: NonNullable<PdfOut["files"]> = [];
    for (const [i, r] of ranges.entries()) {
        const part = await PDFDocument.create();
        const pages = await part.copyPages(src, Array.from({ length: r.to - r.from + 1 }, (_, k) => r.from + k));
        pages.forEach((p) => part.addPage(p));
        part.setTitle(r.title);
        const name = `${String(i + 1).padStart(2, "0")}-${r.title.replace(/[\\/:*?"<>|]+/g, "").slice(0, 60).trim() || "part"}.pdf`;
        const bytes = await part.save();
        zip[name] = bytes;
        outFiles.push(pdfFile(name, bytes));
    }
    return { text: ranges.map((r, i) => `${i + 1}. ${r.title}: pages ${r.from + 1}–${r.to + 1}`).join("\n"), files: outFiles.length > 12 ? [{ name: `${stem(f.name)}-chapters.zip`, bytes: zipSync(zip, { level: 0 }), mime: "application/zip" }] : outFiles };
}

/* ---------- page organiser ---------- */

/** Parse "1, 3-5, 2r, 6x" — r rotates 90°, l rotates -90°, u turns 180°, x deletes. Pages not listed are dropped. */
export function parseOrganize(spec: string, count: number): { index: number; rotate: number }[] {
    const out: { index: number; rotate: number }[] = [];
    for (const part of spec.split(/[,;\s]+/).filter(Boolean)) {
        const m = /^(\d+)(?:-(\d+))?([rlux]?)$/i.exec(part);
        if (!m) throw new Error(`"${part}" is not valid. Use page numbers and ranges, with r, l or u to rotate.`);
        const a = Number(m[1]), b = Number(m[2] ?? m[1]);
        if (a < 1 || b < 1 || a > count || b > count) throw new Error(`Pages must be between 1 and ${count}.`);
        const flag = m[3].toLowerCase();
        if (flag === "x") continue;
        const rotate = flag === "r" ? 90 : flag === "l" ? 270 : flag === "u" ? 180 : 0;
        const seq = a <= b ? Array.from({ length: b - a + 1 }, (_, i) => a + i) : Array.from({ length: a - b + 1 }, (_, i) => a - i);
        for (const p of seq) out.push({ index: p - 1, rotate });
    }
    if (!out.length) throw new Error("List the pages to keep, in the new order.");
    return out;
}

export async function organizePages(files: PdfIn[], fields: Fields = {}): Promise<PdfOut> {
    const f = pdfOf(files);
    const src = await load(f);
    const count = src.getPageCount();
    const spec = (fields.order ?? "").trim() || `1-${count}`;
    const plan = parseOrganize(spec, count);
    const out = await PDFDocument.create();
    const copied = await out.copyPages(src, plan.map((p) => p.index));
    copied.forEach((page, i) => {
        if (plan[i].rotate) page.setRotation(degrees((page.getRotation().angle + plan[i].rotate) % 360));
        out.addPage(page);
    });
    return { text: `${count} pages → ${plan.length}: ${plan.map((p) => `${p.index + 1}${p.rotate ? `↻${p.rotate}` : ""}`).join(", ")}`, files: [pdfFile(`${stem(f.name)}-organized.pdf`, await out.save())] };
}

/* ---------- HTML, DOCX, PPTX and HEIC to PDF (browser) ---------- */

const A4: [number, number] = [595.28, 841.89];
const LETTER: [number, number] = [612, 792];

/** Render sanitised HTML in an off-screen element and cut it into PDF pages. */
export async function renderHtmlToPdf(html: string, fields: Fields = {}, title = "document"): Promise<Uint8Array> {
    const [pw, ph] = fields.paper === "letter" ? LETTER : A4;
    const landscape = fields.orientation === "landscape";
    const [W, H] = landscape ? [ph, pw] : [pw, ph];
    const margin = Math.max(0, Number(fields.margin ?? 40));
    const cssWidth = 794 * ((W - margin * 2) / (A4[0] - 80));
    const host = document.createElement("div");
    host.style.cssText = `position:fixed;left:-10000px;top:0;width:${cssWidth}px;background:#fff;color:#111;font:14px/1.55 system-ui,sans-serif;padding:0`;
    const clean = html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/\son\w+="[^"]*"/gi, "").replace(/<(iframe|object|embed)[\s\S]*?>/gi, "");
    host.innerHTML = `<style>img{max-width:100%}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:4px 6px}pre{white-space:pre-wrap}</style>${clean}`;
    document.body.appendChild(host);
    try {
        await Promise.all([...host.querySelectorAll("img")].map((img) => (img.complete ? null : new Promise((ok) => ((img.onload = ok), (img.onerror = ok))))));
        const { toCanvas } = await import("html-to-image");
        const scale = 2;
        const canvas = await toCanvas(host, { pixelRatio: scale, backgroundColor: "#ffffff", cacheBust: false });
        const doc = await PDFDocument.create();
        doc.setTitle(title);
        const contentW = W - margin * 2, contentH = H - margin * 2;
        const pxPerPt = canvas.width / contentW;
        const sliceH = Math.floor(contentH * pxPerPt);
        for (let y = 0; y < canvas.height; y += sliceH) {
            const h = Math.min(sliceH, canvas.height - y);
            const part = document.createElement("canvas");
            part.width = canvas.width;
            part.height = h;
            part.getContext("2d")!.drawImage(canvas, 0, y, canvas.width, h, 0, 0, canvas.width, h);
            const blob = await new Promise<Blob | null>((ok) => part.toBlob(ok, "image/jpeg", 0.92));
            const img = await doc.embedJpg(new Uint8Array(await blob!.arrayBuffer()));
            const page = doc.addPage([W, H]);
            page.drawImage(img, { x: margin, y: H - margin - h / pxPerPt, width: contentW, height: h / pxPerPt });
        }
        return await doc.save();
    } finally {
        host.remove();
    }
}

export async function htmlToPdf(files: PdfIn[], fields: Fields = {}): Promise<PdfOut> {
    const html = fields.html?.trim() || (files[0] ? strFromU8(files[0].bytes) : "");
    if (!html.trim()) throw new Error("Paste HTML or choose an .html file.");
    const name = files[0] ? stem(files[0].name) : "page";
    const bytes = await renderHtmlToPdf(html, fields, name);
    return { text: "Rendered with your browser's layout engine. Scripts are removed and external images only load if the site allows it.", files: [pdfFile(`${name}.pdf`, bytes)] };
}

const escHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Minimal Markdown to HTML for converted documents: headings, lists, bold, italic, links, tables. */
export function markdownToHtml(md: string): string {
    const inline = (s: string) =>
        escHtml(s)
            .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
            .replace(/(^|[^*])\*(?!\s)(.+?)\*/g, "$1<em>$2</em>")
            .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')
            .replace(/`([^`]+)`/g, "<code>$1</code>");
    const out: string[] = [];
    const lines = md.split(/\r?\n/);
    let list: "ul" | "ol" | null = null;
    const close = () => {
        if (list) out.push(`</${list}>`);
        list = null;
    };
    for (let i = 0; i < lines.length; i++) {
        const l = lines[i];
        let m: RegExpExecArray | null;
        if ((m = /^(#{1,6})\s+(.*)$/.exec(l))) {
            close();
            out.push(`<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`);
        } else if ((m = /^\s*[-*+]\s+(.*)$/.exec(l)) || (m = /^\s*\d+[.)]\s+(.*)$/.exec(l))) {
            const kind = /^\s*\d/.test(l) ? "ol" : "ul";
            if (list !== kind) {
                close();
                out.push(`<${kind}>`);
                list = kind;
            }
            out.push(`<li>${inline(m[1])}</li>`);
        } else if (/^\|.*\|\s*$/.test(l)) {
            close();
            const rows: string[] = [];
            while (i < lines.length && /^\|.*\|\s*$/.test(lines[i])) {
                if (!/^\|[\s:|-]+\|\s*$/.test(lines[i])) rows.push(`<tr>${lines[i].trim().slice(1, -1).split("|").map((c) => `<td>${inline(c.trim())}</td>`).join("")}</tr>`);
                i++;
            }
            i--;
            out.push(`<table>${rows.join("")}</table>`);
        } else if (!l.trim()) close();
        else {
            close();
            out.push(`<p>${inline(l)}</p>`);
        }
    }
    close();
    return out.join("\n");
}

export async function docxToPdf(files: PdfIn[], fields: Fields = {}): Promise<PdfOut> {
    const f = files.find((x) => /\.docx$/i.test(x.name));
    if (!f) throw new Error("Choose a .docx file.");
    const { docxBytesToMarkdown } = await import("@/lib/docx-markdown");
    const html = markdownToHtml(docxBytesToMarkdown(f.bytes));
    return { text: "Converted through the document's text, headings, lists and tables. Fonts, columns and floating images are simplified.", files: [pdfFile(`${stem(f.name)}.pdf`, await renderHtmlToPdf(html, fields, stem(f.name)))] };
}

/** Text of each slide in order: [title, ...paragraphs]. */
export function pptxSlides(bytes: Uint8Array): string[][] {
    let zip: Record<string, Uint8Array>;
    try {
        zip = unzipSync(bytes);
    } catch {
        throw new Error("This is not a PPTX file.");
    }
    const names = Object.keys(zip).filter((n) => /^ppt\/slides\/slide\d+\.xml$/.test(n)).sort((a, b) => Number(/(\d+)\.xml$/.exec(a)![1]) - Number(/(\d+)\.xml$/.exec(b)![1]));
    if (!names.length) throw new Error("No slides were found in this file.");
    return names.map((n) => {
        const xml = strFromU8(zip[n]);
        return [...xml.matchAll(/<a:p\b[\s\S]*?<\/a:p>/g)].map((p) => [...p[0].matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)].map((t) => t[1]).join("").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').trim()).filter(Boolean);
    });
}

export async function pptxToPdf(files: PdfIn[], fields: Fields = {}): Promise<PdfOut> {
    const f = files.find((x) => /\.pptx$/i.test(x.name));
    if (!f) throw new Error("Choose a .pptx file.");
    const slides = pptxSlides(f.bytes);
    const html = slides.map((s, i) => `<section style="height:540px;box-sizing:border-box;padding:48px 56px;border:1px solid #ddd;margin-bottom:24px;page-break-after:always"><div style="color:#888;font-size:12px">Slide ${i + 1}</div><h1 style="font-size:32px;margin:8px 0 20px">${escHtml(s[0] ?? "")}</h1><ul style="font-size:20px">${s.slice(1).map((p) => `<li>${escHtml(p)}</li>`).join("")}</ul></section>`).join("");
    const bytes = await renderHtmlToPdf(html, { orientation: "landscape", margin: "24", ...fields }, stem(f.name));
    return { text: `${slides.length} slides converted as text outlines (titles and bullet points). Pictures, charts and slide designs are not kept.`, files: [pdfFile(`${stem(f.name)}.pdf`, bytes)] };
}

export async function heicToPdf(files: PdfIn[], fields: Fields = {}): Promise<PdfOut> {
    if (!files.length) throw new Error("Choose HEIC photos.");
    const { decodeHeic } = await import("@/lib/image/heic");
    const doc = await PDFDocument.create();
    for (const f of files) {
        const jpg = await decodeHeic(f, "jpeg", Number(fields.quality ?? 90) / 100);
        const img = await doc.embedJpg(jpg.bytes);
        const fit = fields.page === "a4" ? A4 : [img.width, img.height];
        const page = doc.addPage(fit as [number, number]);
        const k = Math.min(fit[0] / img.width, fit[1] / img.height);
        page.drawImage(img, { x: (fit[0] - img.width * k) / 2, y: (fit[1] - img.height * k) / 2, width: img.width * k, height: img.height * k });
    }
    return { text: `${files.length} photos in one PDF.`, files: [pdfFile(files.length === 1 ? `${stem(files[0].name)}.pdf` : "photos.pdf", await doc.save())] };
}
