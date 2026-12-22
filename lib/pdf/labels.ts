/** Address label sheets as print-ready PDFs for common Avery and A4 templates. */

import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

export interface LabelTemplate {
    label: string;
    page: [number, number];
    cols: number;
    rows: number;
    /** Label width and height, left and top margins, horizontal and vertical pitch, all in points. */
    w: number;
    h: number;
    left: number;
    top: number;
    pitchX: number;
    pitchY: number;
}

const IN = 72, MM = 72 / 25.4;

export const LABEL_TEMPLATES: Record<string, LabelTemplate> = {
    "5160": { label: "Avery 5160 / 8160 (30 per Letter sheet)", page: [8.5 * IN, 11 * IN], cols: 3, rows: 10, w: 2.625 * IN, h: 1 * IN, left: 0.1875 * IN, top: 0.5 * IN, pitchX: 2.75 * IN, pitchY: 1 * IN },
    "5163": { label: "Avery 5163 / 8163 (10 per Letter sheet)", page: [8.5 * IN, 11 * IN], cols: 2, rows: 5, w: 4 * IN, h: 2 * IN, left: 0.15625 * IN, top: 0.5 * IN, pitchX: 4.1875 * IN, pitchY: 2 * IN },
    "5167": { label: "Avery 5167 return address (80 per Letter sheet)", page: [8.5 * IN, 11 * IN], cols: 4, rows: 20, w: 1.75 * IN, h: 0.5 * IN, left: 0.3 * IN, top: 0.5 * IN, pitchX: 2.05 * IN, pitchY: 0.5 * IN },
    L7160: { label: "Avery L7160 (21 per A4 sheet)", page: [210 * MM, 297 * MM], cols: 3, rows: 7, w: 63.5 * MM, h: 38.1 * MM, left: 7.2 * MM, top: 15.1 * MM, pitchX: 66 * MM, pitchY: 38.1 * MM },
    L7163: { label: "Avery L7163 (14 per A4 sheet)", page: [210 * MM, 297 * MM], cols: 2, rows: 7, w: 99.1 * MM, h: 38.1 * MM, left: 4.65 * MM, top: 15.15 * MM, pitchX: 101.6 * MM, pitchY: 38.1 * MM },
    L7651: { label: "Avery L7651 (65 per A4 sheet)", page: [210 * MM, 297 * MM], cols: 5, rows: 13, w: 38.1 * MM, h: 21.2 * MM, left: 4.75 * MM, top: 10.7 * MM, pitchX: 40.6 * MM, pitchY: 21.2 * MM },
};

/** Blocks separated by blank lines; each block is one label. "×3" at the end of a block repeats it. */
export function parseLabels(text: string): string[][] {
    const out: string[][] = [];
    for (const block of text.split(/\n\s*\n/)) {
        const lines = block.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
        if (!lines.length) continue;
        const rep = /^(?:x|×)\s*(\d+)$/i.exec(lines[lines.length - 1]);
        const body = rep ? lines.slice(0, -1) : lines;
        for (let i = 0; i < (rep ? Math.min(1000, Number(rep[1])) : 1); i++) out.push(body);
    }
    if (!out.length) throw new Error("Type at least one address. Separate labels with a blank line.");
    return out;
}

/** Replace characters the standard PDF fonts cannot draw. */
const winAnsi = (s: string) => s.normalize("NFC").replace(/[^\x20-\x7e\xa0-\xff€‘’“”–—•…]/g, "?");

export async function labelSheetPdf(text: string, templateId: string, opts: { skip?: number; fontSize?: number; outlines?: boolean; center?: boolean } = {}): Promise<{ bytes: Uint8Array; labels: number; pages: number }> {
    const t = LABEL_TEMPLATES[templateId] ?? LABEL_TEMPLATES["5160"];
    const labels = parseLabels(text);
    const doc = await PDFDocument.create();
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const bold = await doc.embedFont(StandardFonts.HelveticaBold);
    const per = t.cols * t.rows;
    const skip = Math.max(0, Math.min(per - 1, Math.round(opts.skip ?? 0)));
    const total = skip + labels.length;
    const pages = Math.ceil(total / per);
    for (let p = 0; p < pages; p++) {
        const page = doc.addPage(t.page);
        for (let slot = 0; slot < per; slot++) {
            const idx = p * per + slot - skip;
            const x = t.left + (slot % t.cols) * t.pitchX;
            const yTop = t.page[1] - t.top - Math.floor(slot / t.cols) * t.pitchY;
            if (opts.outlines) page.drawRectangle({ x, y: yTop - t.h, width: t.w, height: t.h, borderColor: rgb(0.8, 0.8, 0.8), borderWidth: 0.5 });
            if (idx < 0 || idx >= labels.length) continue;
            const lines = labels[idx].map(winAnsi);
            let size = opts.fontSize ?? Math.min(11, (t.h - 8) / (lines.length * 1.2));
            const pad = Math.min(8, t.w * 0.06);
            const widest = () => Math.max(...lines.map((l, i) => (i === 0 ? bold : font).widthOfTextAtSize(l, size)));
            while (size > 5 && (widest() > t.w - pad * 2 || lines.length * size * 1.2 > t.h - 6)) size -= 0.5;
            const blockH = lines.length * size * 1.2;
            let y = yTop - (t.h - blockH) / 2 - size;
            lines.forEach((line, i) => {
                const f = i === 0 ? bold : font;
                const lw = f.widthOfTextAtSize(line, size);
                page.drawText(line, { x: opts.center ? x + (t.w - lw) / 2 : x + pad, y, size, font: f });
                y -= size * 1.2;
            });
        }
    }
    return { bytes: await doc.save(), labels: labels.length, pages };
}
