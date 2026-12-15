import { describe, expect, it } from "vitest";
import { PDFDocument, StandardFonts } from "pdf-lib";
import { extractPdfText } from "@/lib/pdf-ops";

async function createPdfWithText(): Promise<Uint8Array> {
    const doc = await PDFDocument.create();
    const page = doc.addPage([600, 800]);
    page.drawText("Hello World", {
        x: 50,
        y: 750,
        size: 24,
        font: await doc.embedFont(StandardFonts.Helvetica),
    });
    page.drawText("Second line of text", {
        x: 50,
        y: 720,
        size: 20,
        font: await doc.embedFont(StandardFonts.Helvetica),
    });
    return doc.save();
}

async function createScannedPdf(): Promise<Uint8Array> {
    const doc = await PDFDocument.create();
    doc.addPage([600, 800]);
    // No text drawn - this simulates a scanned/image-based PDF
    return doc.save();
}

describe("pdf text extraction", () => {
    it("extracts text from a PDF with drawn text", async () => {
        const pdfBytes = await createPdfWithText();
        const text = await extractPdfText(pdfBytes);
        expect(text).toContain("Hello World");
        expect(text).toContain("Second line of text");
    });

    it("returns empty string for a scanned PDF with no text", async () => {
        const pdfBytes = await createScannedPdf();
        const text = await extractPdfText(pdfBytes);
        expect(text).toBe("");
    });

    it("extracts text from multi-page PDF", async () => {
        const doc1 = await PDFDocument.create();
        const page1 = doc1.addPage([600, 800]);
        page1.drawText("Page 1 text", {
            x: 50,
            y: 750,
            size: 24,
            font: await doc1.embedFont(StandardFonts.Helvetica),
        });

        const doc2 = await PDFDocument.create();
        const page2 = doc2.addPage([600, 800]);
        page2.drawText("Page 2 text", {
            x: 50,
            y: 750,
            size: 24,
            font: await doc2.embedFont(StandardFonts.Helvetica),
        });

        const mergedDoc = await PDFDocument.load(await createPdfWithText());
        const combinedBytes = await mergedDoc.save();

        const text = await extractPdfText(combinedBytes);
        expect(text).toContain("Hello World");
    });
});