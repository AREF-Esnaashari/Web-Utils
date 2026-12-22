import { strFromU8, strToU8, unzipSync, zipSync } from "fflate";
import { PDFDocument, PDFName, StandardFonts } from "pdf-lib";
import { describe, expect, it } from "vitest";
import { changePdfPassword, editBookmarks, letterheadOverlay, markdownToHtml, organizePages, parseBookmarks, parseOrganize, pptxSlides, protectPdf, restrictPermissions, signPdf, splitRanges, unlockPdf } from "@/lib/pdf/edit";
import { blocksToHtml, blocksToMarkdown, buildDocx, buildEpub, groupLines, linesToTable, pageList, toBlocks } from "@/lib/pdf/render";
import { isEncrypted } from "@/lib/pdf/security";

const item = (str: string, x: number, y: number, size = 10, fontName = "F1") => ({ str, transform: [size, 0, 0, size, x, y], width: str.length * size * 0.5, height: size, fontName });

async function pdf(pages = 3): Promise<Uint8Array> {
    const doc = await PDFDocument.create();
    const font = await doc.embedFont(StandardFonts.Helvetica);
    for (let i = 0; i < pages; i++) doc.addPage([300, 400]).drawText(`Page ${i + 1}`, { x: 20, y: 300, size: 14, font });
    return doc.save();
}
const file = (bytes: Uint8Array, name = "doc.pdf", type = "application/pdf") => ({ name, bytes, type });

describe("pdf text layout", () => {
    it("groups items into lines and blocks", () => {
        const lines = groupLines([item("Title", 50, 700, 24), item("Hello", 50, 650), item("world.", 80, 650), item("Next", 50, 638), item("line", 75, 638), item("• point", 50, 600), item("7", 290, 20)]);
        expect(lines.map((l) => l.items.map((i) => i.text).join(" "))).toEqual(["Title", "Hello world.", "Next line", "• point", "7"]);
        const blocks = toBlocks([{ lines, width: 600, height: 800 }]);
        expect(blocks).toEqual([
            { kind: "h1", text: "Title" },
            { kind: "p", text: "Hello world. Next line" },
            { kind: "li", text: "point" },
        ]);
        expect(blocksToMarkdown(blocks)).toBe("# Title\nHello world. Next line\n\n- point\n");
        expect(blocksToHtml(blocks, "T")).toContain("<ul>\n  <li>point</li>\n</ul>");
    });
    it("clusters tables", () => {
        const lines = groupLines([item("Name", 50, 700), item("Qty", 200, 700), item("Pen", 50, 680), item("3", 200, 680), item("Ink", 50, 660), item("12", 205, 660)]);
        expect(linesToTable(lines)).toEqual([["Name", "Qty"], ["Pen", "3"], ["Ink", "12"]]);
    });
    it("parses page lists", () => {
        expect(pageList("", 3)).toEqual([0, 1, 2]);
        expect(pageList("1-2, 2, 5-", 6)).toEqual([0, 1, 4, 5]);
        expect(() => pageList("9", 3)).toThrow();
    });
    it("builds EPUB and DOCX packages", () => {
        const epub = unzipSync(buildEpub("Book", [{ title: "One", html: "<p>Hi</p>" }]));
        expect(strFromU8(epub.mimetype)).toBe("application/epub+zip");
        expect(strFromU8(epub["OEBPS/content.opf"])).toContain("<dc:title>Book</dc:title>");
        const docx = unzipSync(buildDocx([{ kind: "h1", text: "A & B" }, { kind: "p", text: "Body" }]));
        expect(strFromU8(docx["word/document.xml"])).toContain('<w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t xml:space="preserve">A &amp; B</w:t>');
    });
});

describe("pdf edits", () => {
    it("parses and writes bookmarks", async () => {
        expect(parseBookmarks("Intro | 1\n  Part A | 2\nEnd ... 3", 3)).toEqual([
            { title: "Intro", page: 0, children: [{ title: "Part A", page: 1, children: [] }] },
            { title: "End", page: 2, children: [] },
        ]);
        expect(() => parseBookmarks("Intro", 3)).toThrow();
        expect(() => parseBookmarks("Intro | 9", 3)).toThrow();
        const out = await editBookmarks([file(await pdf())], { bookmarks: "Intro | 1\n  Sub | 2" });
        const doc = await PDFDocument.load(out.files![0].bytes);
        expect(doc.catalog.get(PDFName.of("Outlines"))).toBeDefined();
        expect(doc.catalog.get(PDFName.of("PageMode"))).toBe(PDFName.of("UseOutlines"));
    });
    it("plans bookmark splits", () => {
        expect(splitRanges([{ title: "A", page: 2 }, { title: "B", page: 5 }], 8)).toEqual([
            { title: "Front matter", from: 0, to: 1 },
            { title: "A", from: 2, to: 4 },
            { title: "B", from: 5, to: 7 },
        ]);
    });
    it("organises pages", async () => {
        expect(parseOrganize("3, 1-2r, 2x", 3)).toEqual([{ index: 2, rotate: 0 }, { index: 0, rotate: 90 }, { index: 1, rotate: 90 }]);
        expect(() => parseOrganize("4", 3)).toThrow();
        const out = await organizePages([file(await pdf())], { order: "3, 1u" });
        const doc = await PDFDocument.load(out.files![0].bytes);
        expect(doc.getPageCount()).toBe(2);
        expect(doc.getPage(1).getRotation().angle).toBe(180);
    });
    it("signs and adds letterheads", async () => {
        const png = Uint8Array.from(atob("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="), (c) => c.charCodeAt(0));
        const signed = await signPdf([file(await pdf(2)), file(png, "sig.png", "image/png")], { pages: "all", date: "no" });
        expect(signed.text).toContain("2 pages");
        await expect(signPdf([file(await pdf())], {})).rejects.toThrow(/signature/);
        const lh = await letterheadOverlay([file(await pdf(2)), file(await pdf(1), "head.pdf")], {});
        expect((await PDFDocument.load(lh.files![0].bytes)).getPageCount()).toBe(2);
    });
    it("protects, restricts, unlocks and changes passwords", async () => {
        const plain = await pdf(1);
        await expect(protectPdf([file(plain)], { password: "abc" })).rejects.toThrow(/at least 4/);
        await expect(protectPdf([file(plain)], { password: "abcd", confirm: "abce" })).rejects.toThrow(/match/);
        const locked = (await protectPdf([file(plain)], { password: "abcd", confirm: "abcd" })).files![0].bytes;
        expect(await isEncrypted(locked)).toBe(true);
        const changed = (await changePdfPassword([file(locked)], { password: "abcd", newPassword: "wxyz" })).files![0].bytes;
        await expect(unlockPdf([file(changed)], { password: "abcd" })).rejects.toThrow(/not correct/);
        const open = (await unlockPdf([file(changed)], { password: "wxyz" })).files![0].bytes;
        expect(await isEncrypted(open)).toBe(false);
        const limited = await restrictPermissions([file(plain)], { owner: "boss", copy: "no" });
        expect(limited.text).toContain("block: copy");
    });
    it("converts markdown and reads pptx text", () => {
        expect(markdownToHtml("# T\n- a\n- **b**\n\n| x | y |\n|---|---|\n| 1 | 2 |")).toBe("<h1>T</h1>\n<ul>\n<li>a</li>\n<li><strong>b</strong></li>\n</ul>\n<table><tr><td>x</td><td>y</td></tr><tr><td>1</td><td>2</td></tr></table>");
        const pptx = zipSync({ "ppt/slides/slide2.xml": strToU8("<p:sld><a:p><a:r><a:t>Second</a:t></a:r></a:p></p:sld>"), "ppt/slides/slide1.xml": strToU8("<p:sld><a:p><a:r><a:t>Hello </a:t></a:r><a:r><a:t>there</a:t></a:r></a:p><a:p><a:r><a:t>Point &amp; more</a:t></a:r></a:p></p:sld>") });
        expect(pptxSlides(pptx)).toEqual([["Hello there", "Point & more"], ["Second"]]);
    });
});
