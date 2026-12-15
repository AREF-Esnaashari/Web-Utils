import { describe, expect, it } from "vitest";
import { strToU8, zipSync } from "fflate";
import { DocxError, docxBytesToMarkdown, markdownFileName } from "@/lib/docx-markdown";

const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"';

function docx(body: string, extra: Record<string, string> = {}): Uint8Array {
    const files: Record<string, Uint8Array> = {
        "[Content_Types].xml": strToU8('<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"/>'),
        "word/document.xml": strToU8(`<?xml version="1.0" encoding="UTF-8"?><w:document ${W}><w:body>${body}<w:sectPr/></w:body></w:document>`),
    };
    for (const [name, xml] of Object.entries(extra)) files[name] = strToU8(xml);
    return zipSync(files);
}

const p = (inner: string, pPr = "") => `<w:p>${pPr ? `<w:pPr>${pPr}</w:pPr>` : ""}${inner}</w:p>`;
const r = (text: string, rPr = "") => `<w:r>${rPr ? `<w:rPr>${rPr}</w:rPr>` : ""}<w:t xml:space="preserve">${text}</w:t></w:r>`;
const style = (name: string) => `<w:pStyle w:val="${name}"/>`;
const list = (numId: number, level = 0) => `<w:numPr><w:ilvl w:val="${level}"/><w:numId w:val="${numId}"/></w:numPr>`;

const NUMBERING = `<w:numbering ${W}>
<w:abstractNum w:abstractNumId="0"><w:lvl w:ilvl="0"><w:numFmt w:val="bullet"/></w:lvl><w:lvl w:ilvl="1"><w:numFmt w:val="bullet"/></w:lvl></w:abstractNum>
<w:abstractNum w:abstractNumId="1"><w:lvl w:ilvl="0"><w:numFmt w:val="decimal"/></w:lvl></w:abstractNum>
<w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num>
<w:num w:numId="2"><w:abstractNumId w:val="1"/></w:num>
</w:numbering>`;

describe("DOCX To Markdown", () => {
    it("converts title and heading styles", () => {
        const bytes = docx(p(r("Report"), style("Title")) + p(r("Intro"), style("Heading1")) + p(r("Detail"), style("Heading3")));
        expect(docxBytesToMarkdown(bytes)).toBe("# Report\n\n# Intro\n\n### Detail\n");
    });

    it("keeps bold, italic and bold-italic runs", () => {
        const bytes = docx(p(r("plain ") + r("bold", "<w:b/>") + r(" and ") + r("italic", "<w:i/>") + r(" ") + r("both", "<w:b/><w:i/>")));
        expect(docxBytesToMarkdown(bytes)).toBe("plain **bold** and *italic* ***both***\n");
    });

    it("ignores formatting toggles that are switched off", () => {
        const bytes = docx(p(r("not bold", '<w:b w:val="false"/>')));
        expect(docxBytesToMarkdown(bytes)).toBe("not bold\n");
    });

    it("turns hyperlinks into Markdown links using the relationships file", () => {
        const rels = `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId9" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="https://example.com/a?b=1&amp;c=2" TargetMode="External"/></Relationships>`;
        const bytes = docx(p(r("See ") + `<w:hyperlink r:id="rId9">${r("the site")}</w:hyperlink>`), { "word/_rels/document.xml.rels": rels });
        expect(docxBytesToMarkdown(bytes)).toBe("See [the site](https://example.com/a?b=1&c=2)\n");
    });

    it("writes bullet, nested and numbered lists from numbering.xml", () => {
        const body =
            p(r("Apples"), list(1)) +
            p(r("Green"), list(1, 1)) +
            p(r("Pears"), list(1)) +
            p(r("Between")) +
            p(r("First"), list(2)) +
            p(r("Second"), list(2));
        expect(docxBytesToMarkdown(docx(body, { "word/numbering.xml": NUMBERING }))).toBe(
            "- Apples\n  - Green\n- Pears\n\nBetween\n\n1. First\n2. Second\n",
        );
    });

    it("converts tables to pipe tables and escapes pipes", () => {
        const cell = (text: string) => `<w:tc>${p(r(text))}</w:tc>`;
        const body = `<w:tbl><w:tr>${cell("Name")}${cell("Qty")}</w:tr><w:tr>${cell("a|b")}${cell("2")}</w:tr></w:tbl>`;
        expect(docxBytesToMarkdown(docx(body))).toBe("| Name | Qty |\n| --- | --- |\n| a\\|b | 2 |\n");
    });

    it("handles quotes, line breaks, tabs and XML entities", () => {
        const body =
            p(r("Quoted"), style("Quote")) +
            p(`<w:r><w:t>one</w:t><w:br/><w:t>two</w:t><w:tab/><w:t>&lt;tag&gt; &amp; &#x263A;</w:t></w:r>`);
        expect(docxBytesToMarkdown(docx(body))).toBe("> Quoted\n\none  \ntwo\t<tag> & ☺\n");
    });

    it("escapes Markdown characters in plain text", () => {
        expect(docxBytesToMarkdown(docx(p(r("2*3 and [x]_y"))))).toBe("2\\*3 and \\[x\\]\\_y\n");
    });

    it("rejects empty input", () => {
        expect(() => docxBytesToMarkdown(new Uint8Array())).toThrow(DocxError);
    });

    it("rejects files that are not zip archives", () => {
        expect(() => docxBytesToMarkdown(strToU8("<h1>not a docx</h1>"))).toThrow("not a valid .docx");
    });

    it("rejects zip files without word/document.xml", () => {
        expect(() => docxBytesToMarkdown(zipSync({ "readme.txt": strToU8("hi") }))).toThrow("word/document.xml");
    });

    it("reports a document with no text", () => {
        expect(() => docxBytesToMarkdown(docx(p("")))).toThrow("no text");
    });

    it("names the output after the input file", () => {
        expect(markdownFileName("Q3 report.docx")).toBe("Q3 report.md");
        expect(markdownFileName(".docx")).toBe("document.md");
    });
});
