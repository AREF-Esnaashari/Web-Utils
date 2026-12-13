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

const textOperators = new Set([
    "BT", "ET", "Tj", "TJ", "'", '"', "Td", "TD", "Tf", "Tl", "Ts", "Tr", "Tz", "Tc",
]);

function extractTextFromContentStream(content: string): string {
    const lines = content.split(/\s+/);
    let text = "";
    let i = 0;

    while (i < lines.length) {
        const op = lines[i];

        if (op === "BT") {
            let btText = "";
            i++;
            while (i < lines.length && textOperators.has(lines[i])) {
                const op = lines[i];
                if (op === "ET") {
                    break;
                }
                if (op === "Tj") {
                    i++;
                    if (i < lines.length && lines[i].startsWith("(")) {
                        const str = lines[i].slice(1, -1).replace(/\\n/g, "\n").replace(/\\\(/g, "(").replace(/\\\)/g, ")");
                        btText += str;
                    }
                    i++;
                } else if (op === "TJ") {
                    i++;
                    if (i < lines.length && lines[i].startsWith("[")) {
                        const arrStr = lines[i];
                        const items = arrStr
                            .replace(/[\[\]]/g, "")
                            .split(/\s+/)
                            .filter((s) => s);
                        for (const item of items) {
                            if (item.startsWith("(") && item.endsWith(")")) {
                                const str = item.slice(1, -1).replace(/\\n/g, "\n");
                                btText += str + " ";
                            }
                        }
                    }
                    i++;
                } else if (op === "'" || op === '"') {
                    i++;
                } else if (op === "Td" || op === "TD") {
                    i += 3;
                } else {
                    i++;
                }
            }
            text += btText + "\n";
        } else {
            i++;
        }
    }

    return text.trim();
}

export async function extractPdfText(file: PdfBytes): Promise<string> {
    const doc = await PDFDocument.load(file);
    const pages = doc.getPages();
    const textParts: string[] = [];

    for (const page of pages) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const contentStream: any = (page as any).contentStream || (page as any)._contentStream;
        if (!contentStream) {
            textParts.push("");
            continue;
        }
        const contentStr = contentStream.getContentsString?.() ?? "";
        const pageText = extractTextFromContentStream(contentStr);
        if (pageText) {
            textParts.push(pageText);
        } else {
            textParts.push("");
        }
    }

    return textParts.join("\n").trim();
}


