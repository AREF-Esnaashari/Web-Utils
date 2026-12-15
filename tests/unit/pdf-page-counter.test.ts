import { describe, expect, it } from "vitest";
import { PDFDocument } from "pdf-lib";
import { runCatalogTool } from "@/lib/catalog-ops";
import { countPdfPages, pdfPageCounter, summarizePdfPageCounts } from "@/lib/pdf-ops";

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

function pdfFile(bytes: Uint8Array, name: string): File {
    return new File([bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer], name, {
        type: "application/pdf",
    });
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
        await expect(pdfPageCounter(new Uint8Array(0), 0)).rejects.toThrow("empty");
    });

    it("rejects corrupt PDF with an actionable message", async () => {
        await expect(pdfPageCounter(new Uint8Array([0xff, 0xff, 0xff]), 0)).rejects.toThrow(
            "Could not read this PDF",
        );
    });

    it("returns structured counts and defaults size to the byte length", async () => {
        const pdfBytes = await twoPagePdf();
        await expect(countPdfPages(pdfBytes)).resolves.toEqual({
            pageCount: 2,
            fileSize: pdfBytes.byteLength,
        });
        await expect(countPdfPages(pdfBytes, 2048)).resolves.toEqual({ pageCount: 2, fileSize: 2048 });
    });

    it("rejects a negative size", async () => {
        await expect(countPdfPages(await onePagePdf(), -1)).rejects.toThrow();
    });

    it("summarizes totals across files", () => {
        expect(
            summarizePdfPageCounts([
                { pageCount: 1, fileSize: 1024 },
                { pageCount: 2, fileSize: 2048 },
            ]),
        ).toEqual({ totalPages: 3, totalSize: 3072 });
        expect(summarizePdfPageCounts([])).toEqual({ totalPages: 0, totalSize: 0 });
    });

    it("counts a single file through the catalog runner", async () => {
        const bytes = await twoPagePdf();
        const file = pdfFile(bytes, "report.pdf");
        const result = await runCatalogTool("pdf-page-counter", { files: [file], text: "", fields: {} });
        expect(result.text).toBe(`Pages: 2, Size: ${file.size} bytes`);
    });

    it("counts several files through the catalog runner with a total", async () => {
        const one = pdfFile(await onePagePdf(), "one.pdf");
        const two = pdfFile(await twoPagePdf(), "two.pdf");
        const result = await runCatalogTool("pdf-page-counter", { files: [one, two], text: "", fields: {} });
        expect(result.text).toContain(`one.pdf: Pages: 1, Size: ${one.size} bytes`);
        expect(result.text).toContain(`two.pdf: Pages: 2, Size: ${two.size} bytes`);
        expect(result.text).toContain(`Total: Pages: 3, Size: ${one.size + two.size} bytes`);
    });

    it("rejects through the catalog runner when no file is provided", async () => {
        await expect(runCatalogTool("pdf-page-counter", { files: [], text: "", fields: {} })).rejects.toThrow(
            "Add a file first.",
        );
    });
});
