/** More pdf-lib page tools: images, headers and footers, page numbers, margins, crop, combine, duplicate, insert, interleave, extract, forms, image export, compression and text edits. */

import { strToU8, zipSync } from "fflate";
import { decodePDFRawStream, PDFArray, PDFDocument, PDFName, PDFNumber, PDFRawStream, rgb, StandardFonts, type PDFFont, type PDFPage } from "pdf-lib";

export interface PIn {
    name: string;
    bytes: Uint8Array;
    type?: string;
}

export interface POut {
    text?: string;
    files?: { name: string; bytes: Uint8Array; mime: string }[];
}

type Fields = Record<string, string>;
const PDF = "application/pdf";
const stem = (n: string) => n.replace(/\.[^.]+$/, "") || "document";
const isPdf = (f: PIn) => /\.pdf$/i.test(f.name) || f.type === PDF;
const isImg = (f: PIn) => /^image\/(png|jpe?g)$/i.test(f.type ?? "") || /\.(png|jpe?g)$/i.test(f.name);
const out = (name: string, bytes: Uint8Array) => ({ name, bytes, mime: PDF });
const num = (f: Fields, k: string, d: number) => {
    const v = Number(f[k]);
    return f[k] !== undefined && f[k] !== "" && Number.isFinite(v) ? v : d;
};
const kb = (n: number) => `${(n / 1024).toFixed(1)} KB`;

async function load(f: PIn): Promise<PDFDocument> {
    try {
        return await PDFDocument.load(f.bytes, { updateMetadata: false });
    } catch (e) {
        throw new Error(/encrypt/i.test((e as Error).message) ? `${f.name} is password-protected. Unlock it first.` : `${f.name} is not a readable PDF.`);
    }
}

function firstPdf(files: PIn[]): PIn {
    const f = files.find(isPdf);
    if (!f) throw new Error("Choose a PDF file.");
    return f;
}

/** "1-3, 5, 8-" (1-based) → zero-based indices; "all" or blank = every page. */
export function pages(spec: string | undefined, count: number, fallback: "all" | "none" = "all"): number[] {
    const s = (spec ?? "").trim().toLowerCase();
    if (!s || s === "all") return fallback === "all" ? Array.from({ length: count }, (_, i) => i) : [];
    if (s === "first") return [0];
    if (s === "last") return [count - 1];
    if (s === "odd" || s === "even") return Array.from({ length: count }, (_, i) => i).filter((i) => (i % 2 === 0) === (s === "odd"));
    const set = new Set<number>();
    for (const part of s.split(/[,;\s]+/).filter(Boolean)) {
        const m = /^(\d+)(?:-(\d*))?$/.exec(part);
        if (!m) throw new Error(`"${part}" is not a page or range such as 2-5.`);
        const a = Number(m[1]), b = m[2] === undefined ? a : m[2] === "" ? count : Number(m[2]);
        if (a < 1 || b > count || a > b) throw new Error(`Pages must be between 1 and ${count}.`);
        for (let p = a; p <= b; p++) set.add(p - 1);
    }
    return [...set].sort((x, y) => x - y);
}

const winAnsi = (s: string) => s.normalize("NFC").replace(/[^\x20-\x7e\xa0-\xff€‘’“”–—•…]/g, "?");

/* ---------- images on pages ---------- */

const POS: Record<string, [number, number]> = { "top-left": [0, 1], top: [0.5, 1], "top-right": [1, 1], left: [0, 0.5], center: [0.5, 0.5], right: [1, 0.5], "bottom-left": [0, 0], bottom: [0.5, 0], "bottom-right": [1, 0] };

export async function addImageToPdf(files: PIn[], fields: Fields = {}): Promise<POut> {
    const f = firstPdf(files);
    const img = files.find(isImg);
    if (!img) throw new Error("Add a PNG or JPG image as well as the PDF.");
    const doc = await load(f);
    const embedded = /png/i.test(img.type || img.name) ? await doc.embedPng(img.bytes) : await doc.embedJpg(img.bytes);
    const targets = pages(fields.pages || "1", doc.getPageCount());
    const [fx, fy] = POS[fields.position || "center"] ?? POS.center;
    const opacity = Math.max(0.05, Math.min(1, num(fields, "opacity", 100) / 100));
    for (const i of targets) {
        const page = doc.getPage(i);
        const { width, height } = page.getSize();
        const w = (width * Math.max(1, Math.min(100, num(fields, "size", 40)))) / 100, h = (w / embedded.width) * embedded.height;
        const m = num(fields, "margin", 36);
        page.drawImage(embedded, { x: m + (width - w - m * 2) * fx, y: m + (height - h - m * 2) * fy, width: w, height: h, opacity });
    }
    return { text: `${img.name} placed on ${targets.length} page${targets.length === 1 ? "" : "s"}.`, files: [out(`${stem(f.name)}-with-image.pdf`, await doc.save())] };
}

export async function combinePdfAndImages(files: PIn[], fields: Fields = {}): Promise<POut> {
    if (files.length < 2) throw new Error("Choose at least two PDFs or images; they are combined in the order chosen.");
    const doc = await PDFDocument.create();
    const fit = fields.page || "a4";
    const A4: [number, number] = [595.28, 841.89];
    const lines: string[] = [];
    for (const f of files) {
        if (isPdf(f)) {
            const src = await load(f);
            (await doc.copyPages(src, src.getPageIndices())).forEach((p) => doc.addPage(p));
            lines.push(`${f.name}: ${src.getPageCount()} pages`);
        } else if (isImg(f)) {
            const img = /png/i.test(f.type || f.name) ? await doc.embedPng(f.bytes) : await doc.embedJpg(f.bytes);
            const size: [number, number] = fit === "image" ? [img.width, img.height] : img.width > img.height ? [A4[1], A4[0]] : A4;
            const page = doc.addPage(size);
            const k = Math.min((size[0] - (fit === "image" ? 0 : 48)) / img.width, (size[1] - (fit === "image" ? 0 : 48)) / img.height);
            page.drawImage(img, { x: (size[0] - img.width * k) / 2, y: (size[1] - img.height * k) / 2, width: img.width * k, height: img.height * k });
            lines.push(`${f.name}: image page`);
        } else throw new Error(`${f.name} is not a PDF, PNG or JPG.`);
    }
    return { text: `${doc.getPageCount()} pages:\n${lines.join("\n")}`, files: [out("combined.pdf", await doc.save())] };
}

/* ---------- text on pages ---------- */

export function fillTokens(template: string, n: number, total: number, file: string, date: string): string {
    return template.replace(/\{page\}|\{n\}/g, String(n)).replace(/\{pages\}|\{total\}/g, String(total)).replace(/\{date\}/g, date).replace(/\{file\}/g, file);
}

function drawLine(page: PDFPage, text: string, font: PDFFont, size: number, where: "top" | "bottom", align: string, margin: number, color = rgb(0.2, 0.2, 0.2)) {
    const { width, height } = page.getSize();
    const t = winAnsi(text);
    const w = font.widthOfTextAtSize(t, size);
    const x = align === "left" ? margin : align === "right" ? width - margin - w : (width - w) / 2;
    page.drawText(t, { x, y: where === "top" ? height - margin - size : margin, size, font, color });
}

export async function headerFooter(files: PIn[], fields: Fields = {}): Promise<POut> {
    const f = firstPdf(files);
    const header = fields.header ?? "", footer = fields.footer ?? "Page {page} of {pages}";
    if (!header.trim() && !footer.trim()) throw new Error("Type a header, a footer or both. Use {page}, {pages}, {date} and {file}.");
    const doc = await load(f);
    const font = await doc.embedFont(fields.font === "serif" ? StandardFonts.TimesRoman : StandardFonts.Helvetica);
    const size = Math.max(5, Math.min(36, num(fields, "size", 10)));
    const margin = num(fields, "margin", 28);
    const total = doc.getPageCount();
    const date = new Date().toISOString().slice(0, 10);
    const targets = new Set(pages(fields.pages, total));
    const skipFirst = fields.skipFirst === "yes";
    doc.getPages().forEach((p, i) => {
        if (!targets.has(i) || (skipFirst && i === 0)) return;
        if (header.trim()) drawLine(p, fillTokens(header, i + 1, total, stem(f.name), date), font, size, "top", fields.align || "center", margin);
        if (footer.trim()) drawLine(p, fillTokens(footer, i + 1, total, stem(f.name), date), font, size, "bottom", fields.align || "center", margin);
    });
    return { text: `Header and footer added to ${[...targets].filter((i) => !(skipFirst && i === 0)).length} pages.`, files: [out(`${stem(f.name)}-header-footer.pdf`, await doc.save())] };
}

export async function addPageNumbers(files: PIn[], fields: Fields = {}): Promise<POut> {
    const f = firstPdf(files);
    const doc = await load(f);
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const total = doc.getPageCount();
    const start = Math.round(num(fields, "start", 1));
    const format = fields.format || "{n}";
    const [pos, align] = (fields.position || "bottom-center").split("-") as ["top" | "bottom", string];
    const size = Math.max(5, Math.min(36, num(fields, "size", 10)));
    const skip = fields.skipFirst === "yes";
    let n = start;
    doc.getPages().forEach((p, i) => {
        if (skip && i === 0) return;
        const label = format === "roman" ? toRoman(n) : fillTokens(format, n, total - (skip ? 1 : 0) + start - 1, stem(f.name), "");
        const al = align === "outside" ? (i % 2 ? "left" : "right") : align;
        drawLine(p, label, font, size, pos, al === "center" ? "center" : al, num(fields, "margin", 28));
        n++;
    });
    return { text: `Numbered ${n - start} pages starting at ${start}.`, files: [out(`${stem(f.name)}-numbered.pdf`, await doc.save())] };
}

export function toRoman(n: number): string {
    if (n <= 0 || n >= 4000) return String(n);
    const map: [number, string][] = [[1000, "m"], [900, "cm"], [500, "d"], [400, "cd"], [100, "c"], [90, "xc"], [50, "l"], [40, "xl"], [10, "x"], [9, "ix"], [5, "v"], [4, "iv"], [1, "i"]];
    let s = "";
    for (const [v, r] of map) while (n >= v) (s += r), (n -= v);
    return s;
}

export async function addTextToPdf(files: PIn[], fields: Fields = {}): Promise<POut> {
    const f = firstPdf(files);
    const doc = await load(f);
    const fonts = { sans: await doc.embedFont(StandardFonts.Helvetica), bold: await doc.embedFont(StandardFonts.HelveticaBold), serif: await doc.embedFont(StandardFonts.TimesRoman), mono: await doc.embedFont(StandardFonts.Courier) };
    const lines = (fields.edits ?? "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (!lines.length) throw new Error("Add lines like: 1, 10, 90, 14, Approved — page, x %, y % from top, size, text.");
    const hex = /^#?([0-9a-f]{6})$/i.exec(fields.color ?? "");
    const color = hex ? rgb(parseInt(hex[1].slice(0, 2), 16) / 255, parseInt(hex[1].slice(2, 4), 16) / 255, parseInt(hex[1].slice(4), 16) / 255) : rgb(0, 0, 0);
    for (const [i, line] of lines.entries()) {
        const m = /^(\d+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*(.+)$/.exec(line);
        if (!m) throw new Error(`Line ${i + 1}: use page, x %, y %, size, text.`);
        const pi = Number(m[1]) - 1;
        if (pi < 0 || pi >= doc.getPageCount()) throw new Error(`Line ${i + 1}: the PDF has ${doc.getPageCount()} pages.`);
        const page = doc.getPage(pi);
        const { width, height } = page.getSize();
        const size = Number(m[4]);
        page.drawText(winAnsi(m[5]), { x: (Number(m[2]) / 100) * width, y: height - (Number(m[3]) / 100) * height - size, size, font: fonts[(fields.font as keyof typeof fonts) || "sans"] ?? fonts.sans, color });
        if (fields.box === "yes") {
            const w = fonts.sans.widthOfTextAtSize(winAnsi(m[5]), size);
            page.drawRectangle({ x: (Number(m[2]) / 100) * width - 2, y: height - (Number(m[3]) / 100) * height - size * 1.25, width: w + 4, height: size * 1.4, borderColor: color, borderWidth: 0.75 });
        }
    }
    return { text: `${lines.length} text item${lines.length === 1 ? "" : "s"} added.`, files: [out(`${stem(f.name)}-edited.pdf`, await doc.save())] };
}

/* ---------- page boxes ---------- */

export async function addMargins(files: PIn[], fields: Fields = {}): Promise<POut> {
    const f = firstPdf(files);
    const doc = await load(f);
    const unit = fields.unit === "mm" ? 72 / 25.4 : fields.unit === "in" ? 72 : 1;
    const m = num(fields, "margin", fields.unit === "mm" ? 10 : 36) * unit;
    if (m <= 0 || m > 400) throw new Error("Use a margin between 0 and about 14 cm.");
    for (const p of doc.getPages()) {
        const box = p.getMediaBox();
        p.setMediaBox(box.x - m, box.y - m, box.width + m * 2, box.height + m * 2);
        p.setCropBox(box.x - m, box.y - m, box.width + m * 2, box.height + m * 2);
        if (fields.color && /^#[0-9a-f]{6}$/i.test(fields.color) && fields.color.toLowerCase() !== "#ffffff") {
            const c = fields.color;
            const col = rgb(parseInt(c.slice(1, 3), 16) / 255, parseInt(c.slice(3, 5), 16) / 255, parseInt(c.slice(5), 16) / 255);
            for (const [x, y, w, h] of [[box.x - m, box.y - m, box.width + m * 2, m], [box.x - m, box.y + box.height, box.width + m * 2, m], [box.x - m, box.y, m, box.height], [box.x + box.width, box.y, m, box.height]]) p.drawRectangle({ x, y, width: w, height: h, color: col });
        }
    }
    return { text: `Added ${(m / unit).toFixed(1)} ${fields.unit || "pt"} of margin on every side of ${doc.getPageCount()} pages.`, files: [out(`${stem(f.name)}-margins.pdf`, await doc.save())] };
}

export async function cropPdf(files: PIn[], fields: Fields = {}): Promise<POut> {
    const f = firstPdf(files);
    const doc = await load(f);
    const unit = fields.unit === "pt" ? "pt" : fields.unit === "mm" ? "mm" : "%";
    const vals = ["top", "right", "bottom", "left"].map((k) => num(fields, k, 0));
    if (vals.every((v) => v === 0)) throw new Error("Enter how much to trim from at least one edge.");
    if (vals.some((v) => v < 0)) throw new Error("Crop amounts cannot be negative.");
    const targets = new Set(pages(fields.pages, doc.getPageCount()));
    doc.getPages().forEach((p, i) => {
        if (!targets.has(i)) return;
        const b = p.getMediaBox();
        const [t, r, bo, l] = vals.map((v, k) => (unit === "%" ? (v / 100) * (k % 2 ? b.width : b.height) : unit === "mm" ? (v * 72) / 25.4 : v));
        if (l + r >= b.width - 10 || t + bo >= b.height - 10) throw new Error(`The crop removes all of page ${i + 1}.`);
        p.setCropBox(b.x + l, b.y + bo, b.width - l - r, b.height - t - bo);
        if (fields.hard === "yes") p.setMediaBox(b.x + l, b.y + bo, b.width - l - r, b.height - t - bo);
    });
    return { text: `Cropped ${targets.size} pages (${vals.join(", ")} ${unit} from top, right, bottom, left). ${fields.hard === "yes" ? "The page size itself was reduced." : "The hidden area is still in the file; viewers and printers show only the crop box."}`, files: [out(`${stem(f.name)}-cropped.pdf`, await doc.save())] };
}

/* ---------- page operations ---------- */

export async function deletePages(files: PIn[], fields: Fields = {}): Promise<POut> {
    const f = firstPdf(files);
    const src = await load(f);
    const count = src.getPageCount();
    const drop = new Set(pages(fields.pages, count, "none"));
    if (!drop.size) throw new Error("Enter the pages to delete, such as 2, 5-7.");
    if (drop.size >= count) throw new Error("That would delete every page.");
    const keep = src.getPageIndices().filter((i) => !drop.has(i));
    const doc = await PDFDocument.create();
    (await doc.copyPages(src, keep)).forEach((p) => doc.addPage(p));
    return { text: `Deleted ${drop.size} pages (${[...drop].map((i) => i + 1).join(", ")}); ${keep.length} remain.`, files: [out(`${stem(f.name)}-deleted.pdf`, await doc.save())] };
}

export async function extractPages(files: PIn[], fields: Fields = {}): Promise<POut> {
    const f = firstPdf(files);
    const src = await load(f);
    const pick = pages(fields.pages, src.getPageCount(), "none");
    if (!pick.length) throw new Error("Enter the pages to extract, such as 1-3, 8.");
    if (fields.separate === "yes") {
        const parts: { name: string; bytes: Uint8Array; mime: string }[] = [];
        for (const i of pick) {
            const d = await PDFDocument.create();
            d.addPage((await d.copyPages(src, [i]))[0]);
            parts.push(out(`${stem(f.name)}-page-${i + 1}.pdf`, await d.save()));
        }
        return { text: `${parts.length} single-page PDFs.`, files: parts.length > 12 ? [{ name: `${stem(f.name)}-pages.zip`, bytes: zipSync(Object.fromEntries(parts.map((p) => [p.name, p.bytes]))), mime: "application/zip" }] : parts };
    }
    const doc = await PDFDocument.create();
    (await doc.copyPages(src, pick)).forEach((p) => doc.addPage(p));
    return { text: `Extracted pages ${pick.map((i) => i + 1).join(", ")} of ${src.getPageCount()}.`, files: [out(`${stem(f.name)}-extract.pdf`, await doc.save())] };
}

export async function duplicatePages(files: PIn[], fields: Fields = {}): Promise<POut> {
    const f = firstPdf(files);
    const src = await load(f);
    const count = src.getPageCount();
    const pick = pages(fields.pages, count, "none");
    if (!pick.length) throw new Error("Enter the pages to duplicate.");
    const copies = Math.max(1, Math.min(50, Math.round(num(fields, "copies", 1))));
    const where = fields.where || "after";
    const order: number[] = [];
    if (where === "end") {
        order.push(...src.getPageIndices());
        for (let c = 0; c < copies; c++) order.push(...pick);
    } else for (const i of src.getPageIndices()) {
        order.push(i);
        if (pick.includes(i)) for (let c = 0; c < copies; c++) order.push(i);
    }
    const doc = await PDFDocument.create();
    (await doc.copyPages(src, order)).forEach((p) => doc.addPage(p));
    return { text: `${count} pages → ${order.length}: pages ${pick.map((i) => i + 1).join(", ")} duplicated ${copies}× ${where === "end" ? "at the end" : "after themselves"}.`, files: [out(`${stem(f.name)}-duplicated.pdf`, await doc.save())] };
}

export async function insertBlankPages(files: PIn[], fields: Fields = {}): Promise<POut> {
    const f = firstPdf(files);
    const doc = await load(f);
    const count = doc.getPageCount();
    const after = Math.round(num(fields, "after", count));
    if (after < 0 || after > count) throw new Error(`"Insert after page" must be from 0 (at the start) to ${count}.`);
    const n = Math.max(1, Math.min(100, Math.round(num(fields, "count", 1))));
    const ref = doc.getPage(Math.max(0, Math.min(count - 1, after - 1))).getSize();
    const size: [number, number] = fields.size === "a4" ? [595.28, 841.89] : fields.size === "letter" ? [612, 792] : [ref.width, ref.height];
    for (let i = 0; i < n; i++) doc.insertPage(after + i, size);
    if (fields.every === "yes") {
        // Insert one blank page after every original page instead.
        const fresh = await load(f);
        const d = await PDFDocument.create();
        for (const [i, p] of (await d.copyPages(fresh, fresh.getPageIndices())).entries()) {
            d.addPage(p);
            const s = fresh.getPage(i).getSize();
            d.addPage([s.width, s.height]);
        }
        return { text: `A blank page was added after each of ${count} pages.`, files: [out(`${stem(f.name)}-blank-pages.pdf`, await d.save())] };
    }
    return { text: `${n} blank page${n === 1 ? "" : "s"} inserted ${after === 0 ? "at the start" : `after page ${after}`}; ${count + n} pages now.`, files: [out(`${stem(f.name)}-blank-pages.pdf`, await doc.save())] };
}

export async function interleaveScans(files: PIn[], fields: Fields = {}): Promise<POut> {
    const pdfs = files.filter(isPdf);
    if (pdfs.length !== 2) throw new Error("Choose exactly two PDFs: the front sides first, then the back sides.");
    const [a, b] = await Promise.all(pdfs.map(load));
    const na = a.getPageCount(), nb = b.getPageCount();
    if (Math.abs(na - nb) > 1) throw new Error(`The PDFs have ${na} and ${nb} pages; they should match (or differ by one).`);
    const doc = await PDFDocument.create();
    const fa = await doc.copyPages(a, a.getPageIndices());
    let fb = await doc.copyPages(b, b.getPageIndices());
    if (fields.reverse !== "no") fb = fb.reverse();
    for (let i = 0; i < Math.max(na, nb); i++) {
        if (fa[i]) doc.addPage(fa[i]);
        if (fb[i]) doc.addPage(fb[i]);
    }
    return { text: `Interleaved ${na} front and ${nb} back pages${fields.reverse !== "no" ? " (back sides reversed, as a duplex-less scanner produces them)" : ""}.`, files: [out("interleaved.pdf", await doc.save())] };
}

/* ---------- forms ---------- */

export async function fillForm(files: PIn[], fields: Fields = {}): Promise<POut> {
    const f = firstPdf(files);
    const doc = await load(f);
    const form = doc.getForm();
    const all = form.getFields();
    if (!all.length) throw new Error("This PDF has no fillable form fields.");
    const describe = () =>
        all.map((fl) => {
            const type = fl.constructor.name.replace(/^PDF/, "");
            const opts = "getOptions" in fl ? ` [${(fl as unknown as { getOptions(): string[] }).getOptions().join(" | ")}]` : "";
            return `${fl.getName()} = ${"getText" in fl ? ((fl as unknown as { getText(): string | undefined }).getText() ?? "") : "isChecked" in fl ? String((fl as unknown as { isChecked(): boolean }).isChecked()) : ""}   (${type}${opts})`;
        });
    const lines = (fields.values ?? "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (!lines.length) return { text: `${all.length} fields. Copy these lines into the values box, change the right-hand side and run again:\n\n${describe().join("\n")}` };
    const changed: string[] = [];
    for (const line of lines) {
        const m = /^(.+?)\s*=\s*(.*)$/.exec(line);
        if (!m) throw new Error(`"${line}" should look like Field name = value.`);
        const [, name, value] = m;
        const fl = all.find((x) => x.getName() === name.trim());
        if (!fl) throw new Error(`No field is named "${name.trim()}".`);
        const any = fl as unknown as Record<string, (v?: unknown) => unknown>;
        if ("setText" in fl) any.setText(value);
        else if ("check" in fl) /^(true|yes|x|1|on|checked)$/i.test(value.trim()) ? any.check() : any.uncheck();
        else if ("select" in fl) any.select(value.trim());
        else continue;
        changed.push(name.trim());
    }
    if (fields.flatten === "yes") form.flatten();
    return { text: `Filled ${changed.length} fields${fields.flatten === "yes" ? " and flattened the form so it can no longer be edited" : ""}.`, files: [out(`${stem(f.name)}-filled.pdf`, await doc.save())] };
}

/* ---------- embedded images ---------- */

async function rawToPng(data: Uint8Array, w: number, h: number, channels: number): Promise<Uint8Array> {
    const rgba = new Uint8ClampedArray(w * h * 4);
    for (let i = 0; i < w * h; i++) {
        if (channels === 1) rgba.set([data[i], data[i], data[i], 255], i * 4);
        else if (channels === 4) {
            const [c, m, y, k] = [data[i * 4], data[i * 4 + 1], data[i * 4 + 2], data[i * 4 + 3]].map((x) => x / 255);
            rgba.set([255 * (1 - c) * (1 - k), 255 * (1 - m) * (1 - k), 255 * (1 - y) * (1 - k), 255], i * 4);
        } else rgba.set([data[i * 3], data[i * 3 + 1], data[i * 3 + 2], 255], i * 4);
    }
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    c.getContext("2d")!.putImageData(new ImageData(rgba, w, h), 0, 0);
    const blob = await new Promise<Blob | null>((ok) => c.toBlob(ok, "image/png"));
    return new Uint8Array(await blob!.arrayBuffer());
}

export async function extractImages(files: PIn[]): Promise<POut> {
    const f = firstPdf(files);
    const doc = await load(f);
    const found: { name: string; bytes: Uint8Array; mime: string }[] = [];
    let skipped = 0;
    for (const [, obj] of doc.context.enumerateIndirectObjects()) {
        if (!(obj instanceof PDFRawStream) || obj.dict.get(PDFName.of("Subtype")) !== PDFName.of("Image")) continue;
        const d = obj.dict;
        const w = (d.get(PDFName.of("Width")) as PDFNumber)?.asNumber(), h = (d.get(PDFName.of("Height")) as PDFNumber)?.asNumber();
        const filter = d.get(PDFName.of("Filter"));
        const filters = filter instanceof PDFArray ? filter.asArray().map(String) : filter ? [String(filter)] : [];
        const base = `${stem(f.name)}-image-${String(found.length + 1).padStart(3, "0")}`;
        if (w < 8 || h < 8) continue;
        if (filters[filters.length - 1] === "/DCTDecode") {
            found.push({ name: `${base}.jpg`, bytes: obj.contents, mime: "image/jpeg" });
            continue;
        }
        if (filters[filters.length - 1] === "/JPXDecode") {
            found.push({ name: `${base}.jp2`, bytes: obj.contents, mime: "image/jp2" });
            continue;
        }
        const cs = d.get(PDFName.of("ColorSpace"));
        const bpc = (d.get(PDFName.of("BitsPerComponent")) as PDFNumber | undefined)?.asNumber() ?? 8;
        const channels = cs === PDFName.of("DeviceGray") ? 1 : cs === PDFName.of("DeviceCMYK") ? 4 : cs === PDFName.of("DeviceRGB") ? 3 : 0;
        if (!channels || bpc !== 8 || filters.some((x) => x !== "/FlateDecode")) {
            skipped++;
            continue;
        }
        try {
            const data = decodePDFRawStream(obj).decode();
            if (data.length < w * h * channels) {
                skipped++;
                continue;
            }
            found.push({ name: `${base}.png`, bytes: await rawToPng(data, w, h, channels), mime: "image/png" });
        } catch {
            skipped++;
        }
    }
    if (!found.length) throw new Error(skipped ? `${skipped} images use encodings this tool cannot export (for example indexed colour or JBIG2). Try PDF To PNG to render the pages instead.` : "No embedded images were found in this PDF.");
    return {
        text: `${found.length} images extracted at their original resolution.${skipped ? ` ${skipped} could not be exported.` : ""}`,
        files: found.length > 12 ? [{ name: `${stem(f.name)}-images.zip`, bytes: zipSync(Object.fromEntries(found.map((x) => [x.name, [x.bytes, { level: 0 }]])) as Parameters<typeof zipSync>[0]), mime: "application/zip" }] : found,
    };
}

/* ---------- compression ---------- */

export async function compressPdf(files: PIn[], fields: Fields = {}): Promise<POut> {
    const f = firstPdf(files);
    const mode = fields.mode || "lossless";
    let bytes: Uint8Array;
    let how: string;
    if (mode === "lossless") {
        const doc = await load(f);
        doc.setProducer("Web Utils");
        bytes = await doc.save({ useObjectStreams: true });
        how = "Objects were repacked into compressed object streams; text, vectors and images are untouched.";
    } else {
        const { rasterizePdf } = await import("./render");
        const dpi = mode === "strong" ? "96" : "130";
        const r = await rasterizePdf([f], { dpi });
        bytes = r.files![0].bytes;
        how = `Every page was re-rendered as a ${dpi} DPI JPEG image, so text can no longer be selected.`;
    }
    if (bytes.length >= f.bytes.length) return { text: `No reduction possible with this method: the result would be ${kb(bytes.length)} versus ${kb(f.bytes.length)} originally, so no file was produced.${mode === "lossless" ? " Try a lossy level for scanned or image-heavy PDFs." : ""}` };
    return { text: `${kb(f.bytes.length)} → ${kb(bytes.length)} (${((1 - bytes.length / f.bytes.length) * 100).toFixed(1)}% smaller). ${how}`, files: [out(`${stem(f.name)}-compressed.pdf`, bytes)] };
}

export async function compressToSize(files: PIn[], fields: Fields = {}): Promise<POut> {
    const f = firstPdf(files);
    const target = num(fields, "targetKb", 1000) * 1024;
    if (target < 20 * 1024) throw new Error("Use a target of at least 20 KB.");
    if (f.bytes.length <= target) return { text: `The PDF is already ${kb(f.bytes.length)}, under the ${kb(target)} target. No file was produced.` };
    const lossless = await compressPdf([f], { mode: "lossless" });
    const lb = lossless.files?.[0]?.bytes;
    if (lb && lb.length <= target) return { text: `Reached ${kb(lb.length)} without quality loss (target ${kb(target)}).`, files: lossless.files };
    const { rasterizePdfAt } = await import("./render");
    let best: Uint8Array | null = null, used = "";
    for (const [dpi, q] of [[150, 0.8], [120, 0.7], [100, 0.6], [85, 0.5], [72, 0.45], [60, 0.4], [50, 0.35]] as const) {
        const b = await rasterizePdfAt(f, dpi, q);
        if (b.length <= target) {
            best = b;
            used = `${dpi} DPI, JPEG quality ${Math.round(q * 100)}%`;
            break;
        }
    }
    if (!best) throw new Error(`Even at 50 DPI the PDF is larger than ${kb(target)}. Try a larger target or split the PDF.`);
    return { text: `${kb(f.bytes.length)} → ${kb(best.length)} (target ${kb(target)}) by rendering pages as images at ${used}. Text is no longer selectable.`, files: [out(`${stem(f.name)}-${Math.round(target / 1024)}kb.pdf`, best)] };
}

/* ---------- comparison ---------- */

export async function comparePdfs(files: PIn[]): Promise<POut> {
    const pdfs = files.filter(isPdf);
    if (pdfs.length !== 2) throw new Error("Choose exactly two PDFs to compare.");
    const { pdfPageTexts } = await import("./render");
    const { lineDiff } = await import("@/lib/file-bytes");
    const [ta, tb] = await Promise.all(pdfs.map((p) => pdfPageTexts(p.bytes)));
    const report: string[] = [`${pdfs[0].name}: ${ta.length} pages`, `${pdfs[1].name}: ${tb.length} pages`, ""];
    let changedPages = 0, adds = 0, dels = 0;
    for (let i = 0; i < Math.max(ta.length, tb.length); i++) {
        const diff = lineDiff(ta[i] ?? [], tb[i] ?? []);
        const ch = diff.filter((d) => d.op !== " ");
        if (!ch.length) continue;
        changedPages++;
        adds += ch.filter((d) => d.op === "+").length;
        dels += ch.filter((d) => d.op === "-").length;
        report.push(`Page ${i + 1}:`, ...ch.slice(0, 60).map((d) => `  ${d.op} ${d.line}`), ch.length > 60 ? `  … ${ch.length - 60} more changes` : "", "");
    }
    report.splice(3, 0, changedPages ? `${changedPages} pages differ: ${adds} lines added, ${dels} removed.\n` : "The text of both PDFs is identical (images and layout are not compared).\n");
    const text = report.filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");
    return { text, files: changedPages ? [{ name: "pdf-differences.txt", bytes: strToU8(text), mime: "text/plain" }] : undefined };
}

