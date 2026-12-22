/**
 * OCR with Tesseract (WASM), served from this site's /ocr folder: image to text,
 * receipt scanning and searchable PDFs. Pure receipt parsing is exported for tests.
 */

import { PDFDocument, StandardFonts } from "pdf-lib";
import { withBasePath } from "@/lib/base-path";

export interface OcrIn {
    name: string;
    bytes: Uint8Array;
    type?: string;
}

export interface OcrOut {
    text?: string;
    files?: { name: string; bytes: Uint8Array; mime: string }[];
}

export interface OcrWord {
    text: string;
    confidence: number;
    bbox: { x0: number; y0: number; x1: number; y1: number };
}

type Fields = Record<string, string>;
type TessWorker = { recognize(img: Blob | HTMLCanvasElement, opts?: object, out?: object): Promise<{ data: { text: string; confidence: number; blocks?: { paragraphs: { lines: { words: OcrWord[] }[] }[] }[] | null } }>; setParameters(p: Record<string, string>): Promise<unknown>; terminate(): Promise<unknown> };

const stem = (n: string) => n.replace(/\.[^.]+$/, "") || "scan";
let workerPromise: Promise<TessWorker> | null = null;

async function getWorker(): Promise<TessWorker> {
    workerPromise ??= (async () => {
        const { createWorker } = await import("tesseract.js");
        const abs = (p: string) => new URL(withBasePath(p), window.location.href).href;
        return (await createWorker("eng", 1, {
            workerPath: abs("/ocr/worker.min.js"),
            corePath: abs("/ocr/tesseract-core-simd-lstm.wasm.js"),
            langPath: abs("/ocr"),
            gzip: true,
            cacheMethod: "none",
        })) as unknown as TessWorker;
    })();
    try {
        return await workerPromise;
    } catch (e) {
        workerPromise = null;
        throw new Error(`The OCR engine could not start: ${(e as Error).message}`);
    }
}

export async function recognize(image: Blob | HTMLCanvasElement, psm = "3"): Promise<{ text: string; confidence: number; words: OcrWord[] }> {
    const w = await getWorker();
    await w.setParameters({ tessedit_pageseg_mode: psm, preserve_interword_spaces: "1" });
    const { data } = await w.recognize(image, {}, { text: true, blocks: true });
    const words = (data.blocks ?? []).flatMap((b) => b.paragraphs.flatMap((p) => p.lines.flatMap((l) => l.words)));
    return { text: data.text.trim(), confidence: data.confidence, words };
}

/** Upscale small images and convert to greyscale, which helps Tesseract on photos and screenshots. */
async function prepare(f: OcrIn, enhance: boolean): Promise<HTMLCanvasElement> {
    let bmp: ImageBitmap;
    try {
        bmp = await createImageBitmap(new Blob([f.bytes as BlobPart], { type: f.type || "image/png" }), { imageOrientation: "from-image" });
    } catch {
        throw new Error(`${f.name} is not an image this browser can open.`);
    }
    const scale = Math.max(1, Math.min(3, 1600 / Math.max(bmp.width, bmp.height)));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * scale);
    c.height = Math.round(bmp.height * scale);
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, c.width, c.height);
    if (enhance) ctx.filter = "grayscale(1) contrast(1.4)";
    ctx.drawImage(bmp, 0, 0, c.width, c.height);
    bmp.close();
    return c;
}

export async function imageToText(files: OcrIn[], fields: Fields = {}): Promise<OcrOut> {
    if (!files.length) throw new Error("Choose one or more images with text.");
    const results: string[] = [];
    let all = "";
    for (const f of files) {
        const r = await recognize(await prepare(f, fields.enhance !== "no"), fields.layout === "single" ? "6" : fields.layout === "sparse" ? "11" : "3");
        results.push(`${files.length > 1 ? `=== ${f.name} (confidence ${Math.round(r.confidence)}%)\n` : `Confidence: ${Math.round(r.confidence)}%\n\n`}${r.text || "(no text found)"}`);
        all += `${files.length > 1 ? `=== ${f.name}\n` : ""}${r.text}\n\n`;
    }
    return { text: results.join("\n\n"), files: [{ name: files.length === 1 ? `${stem(files[0].name)}.txt` : "ocr-text.txt", bytes: new TextEncoder().encode(all.trim() + "\n"), mime: "text/plain" }] };
}

/* ---------- receipts ---------- */

export interface Receipt {
    merchant: string;
    date: string;
    total: number | null;
    subtotal: number | null;
    tax: number | null;
    currency: string;
    items: { description: string; amount: number }[];
}

const AMOUNT = /(-?\d{1,3}(?:[.,\s]\d{3})*[.,]\d{2})\s*$/;

export function parseAmount(s: string): number {
    const t = s.replace(/\s/g, "");
    const dec = t.length >= 3 ? t[t.length - 3] : ".";
    const clean = dec === "," ? t.replace(/\./g, "").replace(",", ".") : t.replace(/,/g, "");
    return Number(clean);
}

export function parseReceipt(text: string): Receipt {
    const lines = text.split(/\r?\n/).map((l) => l.replace(/\s+/g, " ").trim()).filter(Boolean);
    const currency = /€|EUR/.test(text) ? "EUR" : /£|GBP/.test(text) ? "GBP" : /₹|INR|Rs\.?/.test(text) ? "INR" : /¥|JPY/.test(text) ? "JPY" : /\$|USD/.test(text) ? "USD" : "";
    const merchant = lines.find((l) => /[a-z]{3,}/i.test(l) && !/receipt|invoice|tel|phone|www|http|\d{3,}/i.test(l)) ?? "";
    const dm = /\b(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})\b|\b(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})\b/.exec(text);
    let date = "";
    if (dm) date = dm[1] ? `${dm[1]}-${dm[2].padStart(2, "0")}-${dm[3].padStart(2, "0")}` : `${dm[6].length === 2 ? `20${dm[6]}` : dm[6]}-${dm[5].padStart(2, "0")}-${dm[4].padStart(2, "0")}`;
    const find = (re: RegExp) => {
        for (let i = lines.length - 1; i >= 0; i--) if (re.test(lines[i])) {
            const m = AMOUNT.exec(lines[i]) ?? AMOUNT.exec(lines[i + 1] ?? "");
            if (m) return parseAmount(m[1]);
        }
        return null;
    };
    const total = find(/\b(grand\s*total|total\s*(due|amount)?|amount\s*due|balance\s*due|to\s*pay)\b/i) ?? find(/\btotal\b/i);
    const subtotal = find(/\bsub\s*-?\s*total\b/i);
    const tax = find(/\b(tax|vat|gst|hst)\b/i);
    const items: Receipt["items"] = [];
    for (const l of lines) {
        if (/total|tax|vat|gst|change|cash|card|visa|mastercard|balance|tip|tender/i.test(l)) continue;
        const m = AMOUNT.exec(l);
        if (!m) continue;
        const desc = l.slice(0, m.index).replace(/[\s.:$€£₹x*@-]+$/, "").trim();
        if (desc.length >= 2 && /[a-z]/i.test(desc)) items.push({ description: desc, amount: parseAmount(m[1]) });
    }
    return { merchant, date, total, subtotal, tax, currency, items };
}

const csvCell = (s: string | number) => (/[",\n]/.test(String(s)) ? `"${String(s).replace(/"/g, '""')}"` : String(s));

export async function scanReceipt(files: OcrIn[], fields: Fields = {}): Promise<OcrOut> {
    if (!files.length) throw new Error("Choose a photo or scan of a receipt.");
    const rows: string[] = ["File,Merchant,Date,Item,Amount,Currency"];
    const summaries: string[] = [];
    for (const f of files) {
        const r = await recognize(await prepare(f, true), "4");
        const rec = parseReceipt(r.text);
        const sum = rec.items.reduce((s, x) => s + x.amount, 0);
        summaries.push([`${f.name} (OCR confidence ${Math.round(r.confidence)}%)`, `Merchant: ${rec.merchant || "?"}`, `Date: ${rec.date || "?"}`, `Items: ${rec.items.length}${rec.items.length ? ` (sum ${sum.toFixed(2)})` : ""}`, rec.subtotal !== null ? `Subtotal: ${rec.subtotal.toFixed(2)}` : "", rec.tax !== null ? `Tax: ${rec.tax.toFixed(2)}` : "", `Total: ${rec.total !== null ? `${rec.total.toFixed(2)} ${rec.currency}` : "not found"}`, ...rec.items.map((i) => `  ${i.description}  ${i.amount.toFixed(2)}`), fields.raw === "yes" ? `\nRecognised text:\n${r.text}` : ""].filter(Boolean).join("\n"));
        for (const i of rec.items) rows.push([f.name, rec.merchant, rec.date, i.description, i.amount.toFixed(2), rec.currency].map(csvCell).join(","));
        rows.push([f.name, rec.merchant, rec.date, "TOTAL", rec.total?.toFixed(2) ?? "", rec.currency].map(csvCell).join(","));
    }
    return { text: `${summaries.join("\n\n")}\n\nCheck the figures against the receipt: OCR can misread smudged or curved paper.`, files: [{ name: "receipts.csv", bytes: new TextEncoder().encode(rows.join("\n")), mime: "text/csv" }] };
}

/* ---------- searchable PDF ---------- */

export async function ocrPdf(files: OcrIn[], fields: Fields = {}): Promise<OcrOut> {
    const f = files.find((x) => /\.pdf$/i.test(x.name) || x.type === "application/pdf") ?? files.find((x) => /^image\//.test(x.type ?? "") || /\.(png|jpe?g|webp|tiff?)$/i.test(x.name));
    if (!f) throw new Error("Choose a scanned PDF (or a scanned image).");
    const dpi = Math.max(150, Math.min(400, Number(fields.dpi) || 250));
    const canvases: HTMLCanvasElement[] = [];
    const sizes: [number, number][] = [];
    if (/\.pdf$/i.test(f.name) || f.type === "application/pdf") {
        const { openPdf } = await import("@/lib/pdf/render");
        const doc = await openPdf(f.bytes, fields.password || undefined);
        try {
            for (let i = 1; i <= doc.numPages; i++) {
                const page = await doc.getPage(i);
                const vp1 = page.getViewport({ scale: 1 });
                const vp = page.getViewport({ scale: dpi / 72 });
                const c = document.createElement("canvas");
                c.width = Math.ceil(vp.width);
                c.height = Math.ceil(vp.height);
                const ctx = c.getContext("2d")!;
                ctx.fillStyle = "#fff";
                ctx.fillRect(0, 0, c.width, c.height);
                await page.render({ canvas: c, canvasContext: ctx, viewport: vp }).promise;
                canvases.push(c);
                sizes.push([vp1.width, vp1.height]);
            }
        } finally {
            void doc.loadingTask.destroy();
        }
    } else {
        const c = await prepare(f, false);
        canvases.push(c);
        sizes.push([(c.width / dpi) * 72, (c.height / dpi) * 72]);
    }
    const out = await PDFDocument.create();
    const font = await out.embedFont(StandardFonts.Helvetica);
    let words = 0, confSum = 0;
    const allText: string[] = [];
    for (const [i, c] of canvases.entries()) {
        const r = await recognize(c, "3");
        confSum += r.confidence;
        allText.push(r.text);
        const [pw, ph] = sizes[i];
        const page = out.addPage([pw, ph]);
        const blob = await new Promise<Blob | null>((ok) => c.toBlob(ok, "image/jpeg", 0.85));
        page.drawImage(await out.embedJpg(new Uint8Array(await blob!.arrayBuffer())), { x: 0, y: 0, width: pw, height: ph });
        const k = pw / c.width;
        for (const w of r.words) {
            const text = w.text.replace(/[^\x20-\x7e\xa0-\xff]/g, "");
            if (!text.trim() || w.confidence < 30) continue;
            const h = (w.bbox.y1 - w.bbox.y0) * k;
            const width = (w.bbox.x1 - w.bbox.x0) * k;
            const size = Math.max(4, h * 0.9);
            const natural = font.widthOfTextAtSize(text, size) || 1;
            // Invisible text sized to cover each word, so search and selection line up with the scan.
            page.drawText(text, { x: w.bbox.x0 * k, y: ph - w.bbox.y1 * k + h * 0.15, size: size * Math.min(3, width / natural), font, opacity: 0 });
            words++;
        }
    }
    const bytes = await out.save();
    return {
        text: `${canvases.length} page${canvases.length === 1 ? "" : "s"} recognised, ${words} words added as a hidden text layer (average confidence ${Math.round(confSum / canvases.length)}%). The PDF is now searchable and its text can be copied.`,
        files: [{ name: `${stem(f.name)}-ocr.pdf`, bytes, mime: "application/pdf" }, { name: `${stem(f.name)}-ocr.txt`, bytes: new TextEncoder().encode(allText.join("\n\n\f")), mime: "text/plain" }],
    };
}
