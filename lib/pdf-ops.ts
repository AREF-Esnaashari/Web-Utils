import { PDFDocument, StandardFonts, degrees } from "pdf-lib";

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


