import { describe, expect, it } from "vitest";
import { PDFDocument } from "pdf-lib";
import { imagesToPdf, mergePdfs, rotatePdf, splitPdf, tableToPdf } from "@/lib/pdf-ops";

async function onePagePdf(): Promise<Uint8Array> {
    const doc = await PDFDocument.create();
    doc.addPage([200, 200]);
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
