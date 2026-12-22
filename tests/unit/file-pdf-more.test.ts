import { strToU8, unzipSync, zipSync } from "fflate";
import { PDFDocument, StandardFonts } from "pdf-lib";
import { describe, expect, it } from "vitest";
import { browseZip, compareFiles, convertEncoding, convertLineEndings, detectType, dummyBytes, folderTree, gzipTool, hexDump, lineDiff, removeBom, renameAll, splitOrJoin } from "@/lib/file-bytes";
import { bdecode, buildIcs, contactsToVcf, decodeAxml, inspectElf, inspectTorrent, notebookToHtml, odtToHtml, parseIcs, parseVcf, parseXmlPlist, viewEml } from "@/lib/file-formats";
import { addMargins, addPageNumbers, compressPdf, cropPdf, deletePages, duplicatePages, extractPages, fillForm, headerFooter, insertBlankPages, interleaveScans, pages, toRoman } from "@/lib/pdf/more";
import { parseAmount, parseReceipt } from "@/lib/ocr";
import { cell, rowsToCsv } from "@/lib/parquet";

const f = (name: string, bytes: Uint8Array, type?: string) => ({ name, bytes, type });
async function pdf(n = 3): Promise<Uint8Array> {
    const d = await PDFDocument.create();
    const font = await d.embedFont(StandardFonts.Helvetica);
    for (let i = 0; i < n; i++) d.addPage([200, 300]).drawText(`P${i + 1}`, { x: 10, y: 10, size: 12, font });
    return d.save();
}
const count = async (b: Uint8Array) => (await PDFDocument.load(b)).getPageCount();

describe("file bytes", () => {
    it("detects types", () => {
        expect(detectType(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])).ext).toBe("png");
        expect(detectType(zipSync({ "word/document.xml": strToU8("x") })).ext).toBe("docx");
        expect(detectType(strToU8("<svg xmlns='x'/>")).ext).toBe("svg");
        expect(detectType(new Uint8Array([0, 1, 2, 3, 255, 254, 0, 9])).ext).toBe("bin");
        expect(hexDump(strToU8("AB"))).toBe("00000000  41 42" + " ".repeat(44) + " |AB|");
    });
    it("fixes BOMs, line endings and encodings", async () => {
        const r = await removeBom([f("a.txt", new Uint8Array([0xef, 0xbb, 0xbf, 0x61]))]);
        expect(Array.from(r.files![0].bytes)).toEqual([0x61]);
        const e = await convertLineEndings([f("a.txt", strToU8("a\r\nb\nc"))], { to: "crlf" });
        expect(new TextDecoder().decode(e.files![0].bytes)).toBe("a\r\nb\r\nc");
        const enc = await convertEncoding([f("a.txt", strToU8("café"))], { to: "windows-1252" });
        expect(Array.from(enc.files![0].bytes)).toEqual([0x63, 0x61, 0x66, 0xe9]);
    });
    it("round-trips gzip and split/join", async () => {
        const data = dummyBytes(5000, "text");
        const gz = await gzipTool([f("a.txt", data)], { mode: "compress" });
        const back = await gzipTool([f("a.txt.gz", gz.files![0].bytes)], {});
        expect(back.files![0].bytes).toEqual(data);
        const big = dummyBytes(5000, "random");
        const parts = unzipSync((await splitOrJoin([f("x.bin", big)], { size: "2", unit: "kb", mode: "split" })).files![0].bytes);
        const joined = await splitOrJoin(Object.entries(parts).map(([n, b]) => f(n, b)), { mode: "join" });
        expect(joined.files![0].bytes).toEqual(big);
        expect(() => dummyBytes(-1, "zeros")).toThrow();
    });
    it("compares, renames, diffs and browses", async () => {
        expect((await compareFiles([f("a", strToU8("x")), f("b", strToU8("x"))])).text).toContain("identical");
        expect((await compareFiles([f("a.txt", strToU8("a\nb")), f("b.txt", strToU8("a\nc"))])).text).toContain("1 lines added, 1 lines removed");
        expect(lineDiff(["a", "b"], ["a", "c"])).toEqual([{ op: " ", line: "a" }, { op: "+", line: "c" }, { op: "-", line: "b" }]);
        expect(renameAll(["IMG 1.JPG", "IMG 2.JPG"], { pattern: "trip-{n:2}", case: "lower" })).toEqual(["trip-01.jpg", "trip-02.jpg"]);
        expect(renameAll(["a.txt", "b.txt"], { pattern: "same" })).toEqual(["same.txt", "same-2.txt"]);
        expect(folderTree([{ path: "r/a/x.txt", size: 1 }, { path: "r/b.txt", size: 2 }])).toBe("r/\n├── a/\n│   └── x.txt\n└── b.txt");
        const z = await browseZip([f("z.zip", zipSync({ "a/b.png": new Uint8Array([1]), "c.txt": strToU8("hi") }))], { filter: "*.png" });
        expect(z.files![0].name).toBe("b.png");
    });
});

describe("file formats", () => {
    it("decodes torrents with info hash", async () => {
        const t = strToU8("d8:announce3:udp4:infod6:lengthi5e4:name5:a.txt12:piece lengthi16384e6:pieces20:aaaaaaaaaaaaaaaaaaaaee");
        expect(bdecode(t).infoRange).not.toBeNull();
        const r = await inspectTorrent([f("a.torrent", t)]);
        expect(r.text).toContain("Name: a.txt");
        expect(r.text).toMatch(/Info hash \(v1\): [0-9a-f]{40}/);
        expect(() => bdecode(strToU8("x"))).toThrow();
    });
    it("parses plist, ICS, VCF and EML", async () => {
        expect(parseXmlPlist('<plist><dict><key>a</key><integer>1</integer><key>b</key><array><true/><string>x</string></array></dict></plist>')).toEqual({ a: 1, b: [true, "x"] });
        const ics = buildIcs([{ summary: "Meet, team", start: new Date(Date.UTC(2025, 0, 2, 9)), end: new Date(Date.UTC(2025, 0, 2, 10)) }]);
        expect(parseIcs(ics)[0]).toMatchObject({ summary: "Meet, team", start: "2025-01-02 09:00 UTC" });
        const v = contactsToVcf([{ name: "Ann Lee", org: "Acme", title: "", emails: ["a@b.c"], phones: ["+1 2"], address: "", url: "", note: "", birthday: "" }]);
        expect(parseVcf(v)[0]).toMatchObject({ name: "Ann Lee", org: "Acme", emails: ["a@b.c"] });
        const eml = "From: =?utf-8?B?w4Fubg==?= <a@b.c>\r\nSubject: Hi\r\nContent-Type: multipart/mixed; boundary=XX\r\n\r\n--XX\r\nContent-Type: text/plain\r\n\r\nHello body\r\n--XX\r\nContent-Type: text/plain; name=n.txt\r\nContent-Disposition: attachment; filename=n.txt\r\nContent-Transfer-Encoding: base64\r\n\r\naGk=\r\n--XX--\r\n";
        const e = await viewEml([f("m.eml", strToU8(eml))]);
        expect(e.text).toContain("From: Ánn <a@b.c>");
        expect(e.text).toContain("Hello body");
        expect(e.files!.find((x) => x.name === "n.txt")?.bytes).toEqual(strToU8("hi"));
    });
    it("renders ODT and notebooks and reads ELF headers", () => {
        const odt = zipSync({ "content.xml": strToU8('<office:text><text:h text:outline-level="1">T</text:h><text:p>Body</text:p></office:text>') });
        expect(odtToHtml(odt).html).toBe("<h1>T</h1><p>Body</p>");
        expect(notebookToHtml({ cells: [{ cell_type: "code", source: ["print(1)"], outputs: [{ output_type: "stream", text: "1" }] }] }, "nb").html).toContain('<pre class="out">1</pre>');
        const elf = new Uint8Array(64);
        elf.set([0x7f, 0x45, 0x4c, 0x46, 2, 1, 1, 0]);
        new DataView(elf.buffer).setUint16(16, 2, true);
        new DataView(elf.buffer).setUint16(18, 0x3e, true);
        expect(inspectElf(elf).join("\n")).toContain("Architecture: x86-64");
        expect(() => decodeAxml(new Uint8Array(8))).toThrow();
    });
});

describe("pdf page tools", () => {
    it("parses page lists and roman numerals", () => {
        expect(pages("1-2, 4-", 5)).toEqual([0, 1, 3, 4]);
        expect(pages("even", 4)).toEqual([1, 3]);
        expect(() => pages("9", 3)).toThrow();
        expect(toRoman(2024)).toBe("mmxxiv");
    });
    it("deletes, extracts, duplicates, inserts and interleaves", async () => {
        const p = f("a.pdf", await pdf(3), "application/pdf");
        expect(await count((await deletePages([p], { pages: "2" })).files![0].bytes)).toBe(2);
        await expect(deletePages([p], { pages: "1-3" })).rejects.toThrow(/every page/);
        expect(await count((await extractPages([p], { pages: "1,3" })).files![0].bytes)).toBe(2);
        expect(await count((await duplicatePages([p], { pages: "1", copies: "2" })).files![0].bytes)).toBe(5);
        expect(await count((await insertBlankPages([p], { after: "0", count: "2" })).files![0].bytes)).toBe(5);
        const il = await interleaveScans([p, f("b.pdf", await pdf(3), "application/pdf")], {});
        expect(await count(il.files![0].bytes)).toBe(6);
        await expect(interleaveScans([p], {})).rejects.toThrow(/exactly two/);
    });
    it("changes page boxes and adds text", async () => {
        const p = f("a.pdf", await pdf(1), "application/pdf");
        const m = await PDFDocument.load((await addMargins([p], { margin: "10", unit: "pt" })).files![0].bytes);
        expect(m.getPage(0).getMediaBox()).toMatchObject({ width: 220, height: 320 });
        const c = await PDFDocument.load((await cropPdf([p], { top: "10", right: "0", bottom: "0", left: "0", unit: "%" })).files![0].bytes);
        expect(c.getPage(0).getCropBox().height).toBeCloseTo(270);
        await expect(cropPdf([p], {})).rejects.toThrow(/at least one edge/);
        expect((await headerFooter([p], { footer: "{page}/{pages}" })).files![0].bytes.length).toBeGreaterThan(p.bytes.length);
        expect((await addPageNumbers([p], {})).text).toContain("Numbered 1 pages");
    });
    it("never claims compression it did not achieve", async () => {
        const r = await compressPdf([f("a.pdf", await pdf(1), "application/pdf")], { mode: "lossless" });
        if (!r.files) expect(r.text).toMatch(/No reduction possible/);
        else expect(r.files[0].bytes.length).toBeLessThan((await pdf(1)).length);
    });
    it("fills forms", async () => {
        const d = await PDFDocument.create();
        d.addPage();
        d.getForm().createTextField("name").addToPage(d.getPage(0));
        const p = f("form.pdf", await d.save(), "application/pdf");
        expect((await fillForm([p], {})).text).toContain("name =");
        const filled = await fillForm([p], { values: "name = Ann" });
        expect((await PDFDocument.load(filled.files![0].bytes)).getForm().getTextField("name").getText()).toBe("Ann");
        await expect(fillForm([p], { values: "nope = 1" })).rejects.toThrow(/No field/);
    });
});

describe("receipts and parquet helpers", () => {
    it("parses receipt text", () => {
        expect(parseAmount("1.234,50")).toBe(1234.5);
        expect(parseAmount("1,234.50")).toBe(1234.5);
        const r = parseReceipt("Corner Cafe\n12/03/2025\nLatte 4.50\nMuffin 3.25\nSubtotal 7.75\nTax 0.62\nTOTAL $8.37");
        expect(r).toMatchObject({ merchant: "Corner Cafe", date: "2025-03-12", total: 8.37, subtotal: 7.75, tax: 0.62, currency: "USD" });
        expect(r.items).toEqual([{ description: "Latte", amount: 4.5 }, { description: "Muffin", amount: 3.25 }]);
    });
    it("serialises parquet cells", () => {
        expect(cell(BigInt(5))).toBe(5);
        expect(cell(BigInt("99999999999999999999"))).toBe("99999999999999999999");
        expect(rowsToCsv(["a", "b"], [{ a: 'x,"y"', b: null }])).toBe('a,b\n"x,""y""",');
    });
});
