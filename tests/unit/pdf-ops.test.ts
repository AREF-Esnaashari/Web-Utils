import { describe, expect, it } from "vitest";
import { PDFDocument, degrees } from "pdf-lib";
import { imagesToPdf, mergePdfs, pdfPageBoxes, rotatePdf, splitPdf, tableToPdf } from "@/lib/pdf-ops";
import { formatPageBoxes, pageBoxOrientation, pageBoxPaperName, pageBoxesCsv } from "@/lib/page-boxes";

async function onePagePdf(): Promise<Uint8Array> {
    const doc = await PDFDocument.create();
    doc.addPage([200, 200]);
    return doc.save();
}

async function mixedSizePdf(): Promise<Uint8Array> {
    const doc = await PDFDocument.create();
    doc.addPage([595.28, 841.89]);
    doc.addPage([612, 792]);
    const rotated = doc.addPage([841.89, 1190.55]);
    rotated.setRotation(degrees(90));
    return doc.save();
}

describe("pdf ops", () => {
    it("merges two PDFs into one with both pages", async () => {
        const merged = await mergePdfs([await onePagePdf(), await onePagePdf()]);
        const doc = await PDFDocument.load(merged);
        expect(doc.getPageCount()).toBe(2);
    });

    it("splits a two-page PDF into one file per page", async () => {
        const merged = await mergePdfs([await onePagePdf(), await onePagePdf()]);
        const parts = await splitPdf(merged);
        expect(parts).toHaveLength(2);
        expect(parts[0].name).toBe("page-1.pdf");
    });

    it("rotates every page", async () => {
        const rotated = await rotatePdf(await onePagePdf(), 90);
        const doc = await PDFDocument.load(rotated);
        expect(doc.getPages()[0].getRotation().angle).toBe(90);
    });

    it("rejects an empty image list", async () => {
        await expect(imagesToPdf([])).rejects.toThrow(/image/i);
    });

    it("draws a table into a PDF", async () => {
        const bytes = await tableToPdf([["a", "b"], ["1", "2"]], "Demo");
        const doc = await PDFDocument.load(bytes);
        expect(doc.getPageCount()).toBeGreaterThanOrEqual(1);
    });
});

describe("pdf page dimensions", () => {
    it("reports each page box in points and millimetres", async () => {
        const boxes = await pdfPageBoxes(await mixedSizePdf());
        expect(boxes).toHaveLength(3);
        expect(boxes[0]).toMatchObject({
            page: 1,
            widthPt: 595.28,
            heightPt: 841.89,
            widthMm: 210,
            heightMm: 297,
            rotation: 0,
        });
        expect(boxes[1]).toMatchObject({ page: 2, widthPt: 612, heightPt: 792, widthMm: 215.9, heightMm: 279.4 });
        expect(boxes[2].rotation).toBe(90);
        expect(pageBoxPaperName(boxes[0])).toBe("A4");
        expect(pageBoxPaperName(boxes[1])).toBe("Letter");
        expect(pageBoxPaperName(boxes[2])).toBe("A3");
        expect(pageBoxOrientation(boxes[0])).toBe("portrait");
    });

    it("treats landscape pages as the same paper size", async () => {
        const doc = await PDFDocument.create();
        doc.addPage([841.89, 595.28]);
        const [box] = await pdfPageBoxes(await doc.save());
        expect(pageBoxPaperName(box)).toBe("A4");
        expect(pageBoxOrientation(box)).toBe("landscape");
    });

    it("formats a text report and a CSV export", async () => {
        const boxes = await pdfPageBoxes(await mixedSizePdf());
        const report = formatPageBoxes(boxes, "mixed.pdf");
        expect(report).toContain("mixed.pdf - 3 pages");
        expect(report).toContain("A4: 1, Letter: 1, A3: 1");
        expect(report).toContain("Mixed page sizes: 3 different sizes.");
        expect(report).toContain("Width (mm)");
        expect(report).toContain("297");
        const csv = pageBoxesCsv(boxes);
        const lines = csv.trim().split("\n");
        expect(lines[0]).toBe("page,width_pt,height_pt,width_mm,height_mm,paper,orientation,rotation_deg");
        expect(lines[1]).toBe("1,595.28,841.89,210,297,A4,portrait,0");
        expect(lines).toHaveLength(4);
    });

    it("rejects empty, malformed, unsupported, truncated and corrupt inputs", async () => {
        await expect(pdfPageBoxes(new Uint8Array())).rejects.toThrow(/PDF/);
        await expect(pdfPageBoxes(new TextEncoder().encode("%PDF-1.4 not a real PDF"))).rejects.toThrow(/PDF/);
        await expect(pdfPageBoxes(new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]))).rejects.toThrow(/PDF/);
        const valid = await mixedSizePdf();
        await expect(pdfPageBoxes(valid.slice(0, 100))).rejects.toThrow(/PDF/);
        const corrupt = valid.slice();
        for (let index = Math.floor(corrupt.length / 2); index < Math.floor(corrupt.length / 2) + 40; index += 1) {
            corrupt[index] = 0;
        }
        await expect(pdfPageBoxes(corrupt)).rejects.toThrow(/PDF|no pages/i);
    });

    it("handles an empty page box list", () => {
        expect(formatPageBoxes([])).toBe("No pages found.");
        expect(pageBoxesCsv([])).toBe("page,width_pt,height_pt,width_mm,height_mm,paper,orientation,rotation_deg\n");
    });
});
