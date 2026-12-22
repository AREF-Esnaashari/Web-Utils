import { PDFDocument, StandardFonts } from "pdf-lib";
import { describe, expect, it } from "vitest";
import {
    accessibilityCheck,
    batesNumber,
    booklet,
    csvIntoPdf,
    editMetadata,
    extractOddEven,
    fontInspector,
    formFields,
    nUp,
    parsePageRanges,
    pdfVersion,
    removeBlankPages,
    removePageRanges,
    reorderPages,
    resizePages,
    searchPdfs,
    sizeAnalysis,
    splitBySize,
    splitSpreads,
    structureInspector,
    watermark,
    wordCount,
    type PdfFile,
} from "@/lib/pdf/tools";

/** A PDF whose page i (1-based) is i×100 points wide, with "Page i" written on it unless blank. */
async function makePdf(pages: number, opts: { blank?: number[]; form?: boolean } = {}): Promise<PdfFile> {
    const doc = await PDFDocument.create();
    const font = await doc.embedFont(StandardFonts.Helvetica);
    for (let i = 1; i <= pages; i++) {
        const page = doc.addPage([i * 100, 400]);
        if (!opts.blank?.includes(i)) page.drawText(`Page ${i} hello world`, { x: 10, y: 200, size: 12, font });
    }
    if (opts.form) doc.getForm().createTextField("name").setText("Ava");
    return { name: "test.pdf", bytes: await doc.save() };
}

const pageWidths = async (bytes: Uint8Array) => (await PDFDocument.load(bytes)).getPages().map((p) => Math.round(p.getWidth()));
const outBytes = (r: { files?: { bytes: Uint8Array }[] }) => r.files![0].bytes;

describe("page ranges", () => {
    it("parses ranges and rejects bad input", () => {
        expect(parsePageRanges("1, 3-4, 6-", 7)).toEqual([0, 2, 3, 5, 6]);
        expect(() => parsePageRanges("9", 5)).toThrow(/has 5 pages/);
        expect(() => parsePageRanges("a", 5)).toThrow(/not a page/);
    });
});

describe("page operations", () => {
    it("removes, filters and reorders pages", async () => {
        const pdf = await makePdf(5);
        expect(await pageWidths(outBytes(await removePageRanges([pdf], { pages: "2-3" })))).toEqual([100, 400, 500]);
        expect(await pageWidths(outBytes(await extractOddEven([pdf], { which: "even" })))).toEqual([200, 400]);
        expect(await pageWidths(outBytes(await reorderPages([pdf], { order: "5-3, 1" })))).toEqual([500, 400, 300, 100]);
        await expect(removePageRanges([pdf], { pages: "1-5" })).rejects.toThrow(/No pages would be left/);
    });
    it("resizes to A4 and splits spreads", async () => {
        const pdf = await makePdf(2);
        const a4 = await PDFDocument.load(outBytes(await resizePages([pdf], { size: "a4", orientation: "portrait" })));
        expect(a4.getPages().map((p) => [Math.round(p.getWidth()), Math.round(p.getHeight())])).toEqual([[595, 842], [595, 842]]);
        expect(await pageWidths(outBytes(await splitSpreads([pdf], {})))).toEqual([50, 50, 100, 100]);
    });
    it("builds n-up sheets and booklets", async () => {
        const pdf = await makePdf(5);
        expect((await PDFDocument.load(outBytes(await nUp([pdf], { perSheet: "4", size: "a4" })))).getPageCount()).toBe(2);
        await expect(nUp([pdf], { perSheet: "3" })).rejects.toThrow(/2, 4, 6 or 9/);
        const b = await booklet([pdf]);
        expect((await PDFDocument.load(outBytes(b))).getPageCount()).toBe(4);
        expect(b.text).toMatch(/3 blank page/);
    });
    it("splits by size", async () => {
        const res = await splitBySize([await makePdf(3)], { maxMb: "5" });
        expect(res.files).toHaveLength(1);
        await expect(splitBySize([await makePdf(1)], { maxMb: "0.01" })).rejects.toThrow(/at least 0.1 MB/);
    });
    it("removes blank pages", async () => {
        const res = await removeBlankPages([await makePdf(4, { blank: [2, 4] })]);
        expect(res.text).toBe("Removed 2 blank page(s): 2, 4.");
        expect(await pageWidths(outBytes(res))).toEqual([100, 300]);
    });
});

describe("stamping and metadata", () => {
    it("adds Bates numbers and watermarks", async () => {
        const pdf = await makePdf(2);
        const res = await batesNumber([pdf], { prefix: "DOC", start: "7", digits: "4" });
        expect(res.text).toBe("Numbered DOC0007 onwards.");
        expect(outBytes(res).length).toBeGreaterThan(pdf.bytes.length);
        await expect(watermark([pdf], { text: "" })).rejects.toThrow(/watermark text/);
        expect(outBytes(await watermark([pdf], { text: "DRAFT" })).length).toBeGreaterThan(pdf.bytes.length);
    });
    it("edits metadata", async () => {
        const res = await editMetadata([await makePdf(1)], { title: "Report", author: "Ava", keywords: "a, b" });
        const doc = await PDFDocument.load(outBytes(res), { updateMetadata: false });
        expect(doc.getTitle()).toBe("Report");
        expect(doc.getAuthor()).toBe("Ava");
        expect(res.text).toContain("Keywords: a b");
    });
});

describe("inspectors and text", () => {
    it("reports version, structure, size, fonts and forms", async () => {
        const pdf = await makePdf(2, { form: true });
        expect((await pdfVersion([pdf])).text).toMatch(/Header version: PDF 1\.\d/);
        expect((await structureInspector([pdf])).text).toMatch(/Pages: 2[\s\S]*AcroForm\): yes \(1 fields\)/);
        expect((await sizeAnalysis([pdf])).text).toMatch(/2 page\(s\)/);
        expect((await fontInspector([pdf])).text).toMatch(/Helvetica/);
        expect((await formFields([pdf])).text).toMatch(/name \(Text\) = "Ava"/);
        expect((await formFields([await makePdf(1)])).text).toBe("This PDF has no form fields.");
        expect((await accessibilityCheck([pdf])).text).toMatch(/✗ Tagged PDF/);
    });
    it("counts words and searches across PDFs", async () => {
        const pdf = await makePdf(2);
        expect((await wordCount([pdf])).text).toMatch(/test\.pdf: 8 words/);
        const hits = await searchPdfs([pdf, { ...(await makePdf(1)), name: "b.pdf" }], { query: "hello" });
        expect(hits.text).toMatch(/^"hello": 3 matches in 2 file\(s\)/);
        await expect(searchPdfs([pdf], { query: "" })).rejects.toThrow(/word or phrase/);
    });
    it("turns CSV into a PDF table", async () => {
        const res = await csvIntoPdf([{ name: "t.csv", bytes: new TextEncoder().encode("a,b\n1,2\n3,4") }], {});
        expect((await PDFDocument.load(outBytes(res))).getPageCount()).toBeGreaterThan(0);
    });
});
