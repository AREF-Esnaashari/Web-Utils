import { describe, expect, it } from "vitest";
import { htmlToMarkdown } from "@/lib/html-to-markdown";
import { htmlToMarkdown as toolHtmlToMarkdown } from "@/lib/tools/text";

describe("html-to-markdown", () => {
    describe("lib/html-to-markdown.ts", () => {
        it("converts simple paragraph", () => {
            const result = htmlToMarkdown("<p>Hello world</p>");
            expect(result).toBe("Hello world");
        });

        it("converts headings", () => {
            expect(htmlToMarkdown("<h1>Title</h1>")).toBe("# Title");
            expect(htmlToMarkdown("<h2>Subtitle</h2>")).toBe("## Subtitle");
            expect(htmlToMarkdown("<h3>Section</h3>")).toBe("### Section");
            expect(htmlToMarkdown("<h4>Subsection</h4>")).toBe("#### Subsection");
            expect(htmlToMarkdown("<h5>Subsubection</h5>")).toBe("##### Subsubection");
            expect(htmlToMarkdown("<h6>Small</h6>")).toBe("###### Small");
        });

        it("converts bold and italic", () => {
            expect(htmlToMarkdown("<strong>bold</strong>")).toBe("**bold**");
            expect(htmlToMarkdown("<b>bold</b>")).toBe("**bold**");
            expect(htmlToMarkdown("<em>italic</em>")).toBe("*italic*");
            expect(htmlToMarkdown("<i>italic</i>")).toBe("*italic*");
        });

        it("converts links", () => {
            expect(htmlToMarkdown('<a href="https://example.com">link</a>')).toBe("[link](https://example.com)");
        });

        it("converts unordered lists", () => {
            expect(htmlToMarkdown("<ul><li>Item 1</li><li>Item 2</li></ul>")).toBe("- Item 1\n- Item 2");
        });

        it("converts ordered lists", () => {
            expect(htmlToMarkdown("<ol><li>First</li><li>Second</li></ol>")).toBe("1. First\n2. Second");
        });

        it("converts line breaks", () => {
            expect(htmlToMarkdown("Line 1<br>Line 2")).toBe("Line 1\nLine 2");
        });

        it("converts code blocks", () => {
            const result = htmlToMarkdown("<pre><code>console.log('hello')</code></pre>");
            expect(result).toContain("console.log('hello')");
            expect(result).toMatch(/\\\`\\\`\*/);
        });

        it("converts inline code", () => {
            expect(htmlToMarkdown("<code>console.log</code>")).toBe("`console.log`");
        });

        it("converts images", () => {
            expect(htmlToMarkdown('<img src="test.jpg" alt="Test" />')).toBe("![Test](test.jpg)");
        });

        it("converts blockquotes", () => {
            expect(htmlToMarkdown("<blockquote>Quote</blockquote>")).toBe("> Quote");
        });

        it("converts horizontal rule", () => {
            expect(htmlToMarkdown("<hr>")).toBe("\n---\n");
        });

        it("handles nested elements", () => {
            const result = htmlToMarkdown("<p><strong>hello</strong> <em>world</em></p>");
            expect(result).toContain("**hello**");
            expect(result).toContain("*world*");
        });

        it("handles empty input", () => {
            expect(htmlToMarkdown("")).toBe("");
        });

        it("handles no HTML", () => {
            expect(htmlToMarkdown("plain text")).toBe("plain text");
        });

        it("handles malformed HTML gracefully", () => {
            const result = htmlToMarkdown("<div>Hello <world</div>");
            expect(result).toContain("Hello");
        });
    });

    describe("lib/tools/text.ts integration", () => {
        it("htmlToMarkdown function works through tools text", () => {
            const result = toolHtmlToMarkdown("<p>Hello world</p>");
            expect(result).toBe("Hello world");
        });

        it("htmlToMarkdown handles fields parameter", () => {
            const result = toolHtmlToMarkdown("<p>Test</p>", { key: "value" });
            expect(result).toBe("Test");
        });
    });
});