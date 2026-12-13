import { describe, expect, it } from "vitest";
import { PDFDocument } from "pdf-lib";
import { pdfPageCounter } from "@/lib/pdf-ops";

async function onePagePdf(): Promise<Uint8Array> {
    const doc = await PDFDocument.create();
    doc.addPage([200, 200]);
    return doc.save();
}

async function twoPagePdf(): Promise<Uint8Array> {
    const doc = await PDFDocument.create();
    doc.addPage([200, 200]);
    doc.addPage([150, 150]);
    return doc.save();
}

describe("pdf page counter", () => {
    it("counts pages and reports size for a one-page PDF", async () => {
        const pdfBytes = await onePagePdf();
        const result = await pdfPageCounter(pdfBytes, 1024);
        expect(result).toBe("Pages: 1, Size: 1024 bytes");
    });

    it("counts pages and reports size for a two-page PDF", async () => {
        const pdfBytes = await twoPagePdf();
        const result = await pdfPageCounter(pdfBytes, 2048);
        expect(result).toBe("Pages: 2, Size: 2048 bytes");
    });

    it("rejects empty bytes", async () => {
        await expect(pdfPageCounter(new Uint8Array(0), 0)).rejects.toThrow();
    });

    it("rejects corrupt PDF", async () => {
        await expect(pdfPageCounter(new Uint8Array([0xff, 0xff, 0xff]), 0)).rejects.toThrow();
    });
});
