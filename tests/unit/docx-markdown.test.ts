import { describe, expect, it } from "vitest";
import { runCatalogText } from "@/lib/catalog-text";

describe("DOCX To Markdown", () => {
    it("converts headings to markdown", () => {
        const result = runCatalogText("docx-to-markdown", "<h1>Title</h1><h2>Subtitle</h2>");
        expect(result).toBe("# Title\n## Subtitle");
    });

    it("converts bold and italic to markdown", () => {
        const result = runCatalogText("docx-to-markdown", "<b>bold text</b> and <i>italic text</i>");
        expect(result).toBe("**bold text** and *italic text*");
    });

    it("converts links to markdown", () => {
        const result = runCatalogText("docx-to-markdown", '<a href="https://example.com">link text</a>');
        expect(result).toBe("[link text](https://example.com)");
    });

    it("converts unordered list to markdown", () => {
        const result = runCatalogText("docx-to-markdown", "<ul><li>item 1</li><li>item 2</li></ul>");
        expect(result).toBe("- item 1\n- item 2");
    });

    it("converts ordered list to markdown", () => {
        const result = runCatalogText("docx-to-markdown", "<ol><li>first</li><li>second</li></ol>");
        expect(result).toBe("1. first\n2. second");
    });

    it("converts paragraphs to markdown", () => {
        const result = runCatalogText("docx-to-markdown", "<p>paragraph text</p>");
        expect(result).toBe("paragraph text");
    });

    it("converts line breaks to markdown", () => {
        const result = runCatalogText("docx-to-markdown", "line 1<br>line 2");
        expect(result).toBe("line 1\nline 2");
    });

    it("converts horizontal rule to markdown", () => {
        const result = runCatalogText("docx-to-markdown", "<hr/>");
        expect(result).toBe("---");
    });

    it("converts blockquotes to markdown", () => {
        const result = runCatalogText("docx-to-markdown", "> quoted text");
        expect(result).toBe("> quoted text");
    });

    it("converts inline code to markdown", () => {
        const result = runCatalogText("docx-to-markdown", "<code>code</code>");
        expect(result).toBe("`code`");
    });

    it("handles empty input", () => {
        const result = runCatalogText("docx-to-markdown", "");
        expect(result).toBe("");
    });

    it("handles input with no HTML tags", () => {
        const result = runCatalogText("docx-to-markdown", "plain text without tags");
        expect(result).toBe("plain text without tags");
    });

    it("handles nested formatting", () => {
        const result = runCatalogText("docx-to-markdown", "<b><i>bold and italic</i></b>");
        expect(result).toBe("***bold and italic***");
    });

    it("handles multiple spaces and newlines", () => {
        const result = runCatalogText("docx-to-markdown", "<p>  text  </p>");
        expect(result).toBe("text");
    });

    it("handles mixed content with headings and formatting", () => {
        const result = runCatalogText("docx-to-markdown", "<h1>Title</h1><p><b>important</b> text</p>");
        expect(result).toBe("# Title\n**important** text");
    });
});
