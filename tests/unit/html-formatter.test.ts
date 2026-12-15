import { describe, expect, it } from "vitest";
import { htmlFormatter } from "@/lib/tools/developer";

describe("html-formatter", () => {
    it("formats simple div with paragraph", () => {
        const result = htmlFormatter("<div><p>Hello</p></div>");
        expect(result).toContain("<div>");
        expect(result).toContain("<p>Hello</p>");
        expect(result).toContain("</div>");
    });

    it("formats complex nested structure", () => {
        const result = htmlFormatter(
            "<div><p>Hello world</p><ul><li>Item 1</li><li>Item 2</li></ul></div>"
        );
        expect(result).toContain("<div>");
        expect(result).toContain("<p>Hello world</p>");
        expect(result).toContain("<ul>");
        expect(result).toContain("<li>Item 1</li>");
        expect(result).toContain("<li>Item 2</li>");
        expect(result).toContain("</ul>");
        expect(result).toContain("</div>");
    });

    it("handles self-closing tags", () => {
        const result = htmlFormatter('<br><img src="test.jpg" alt="test" />');
        expect(result).toContain("<br>");
        expect(result).toContain('<img');
        expect(result).toContain("alt=");
    });

    it("preserves attributes", () => {
        const result = htmlFormatter('<div class="container" id="main">Content</div>');
        expect(result).toContain('class="container"');
        expect(result).toContain('id="main"');
    });

    it("formats multi-line HTML document", () => {
        const result = htmlFormatter(
            "<html><head><title>Test</title></head><body><p>Paragraph</p></body></html>"
        );
        expect(result).toContain("<html>");
        expect(result).toContain("<head>");
        expect(result).toContain("<title>Test</title>");
        expect(result).toContain("<body>");
        expect(result).toContain("<p>Paragraph</p>");
    });

    it("preserves plain text without HTML tags", () => {
        const result = htmlFormatter("Just some text");
        expect(result).toBe("Just some text");
    });

    it("returns empty string for empty input", () => {
        expect(htmlFormatter("")).toBe("");
    });

    it("returns empty string for null input", () => {
        expect(htmlFormatter(null)).toBe("");
    });

    it("returns empty string for whitespace-only input", () => {
        expect(htmlFormatter("   ")).toBe("");
    });

    it("handles malformed/unclosed tags gracefully", () => {
        const result = htmlFormatter("<div><p>Unclosed");
        expect(result).toBeDefined();
        expect(result).toContain("<div>");
    });

    it("formats multiple paragraphs", () => {
        const result = htmlFormatter("<p>First</p><p>Second</p>");
        expect(result).toContain("<p>First</p>");
        expect(result).toContain("<p>Second</p>");
    });

    it("handles nested block elements", () => {
        const result = htmlFormatter("<div><span>inner</span>outer</div>");
        expect(result).toContain("<div>");
        expect(result).toContain("<span>inner</span>");
        expect(result).toContain("</div>");
    });

    it("keeps inline text spacing on one line", () => {
        expect(htmlFormatter("<p> Hello </p>")).toBe("<p> Hello </p>");
        expect(htmlFormatter("<div><span> Test </span></div>")).toContain("<span> Test </span>");
    });

    it("keeps mixed inline content on one line", () => {
        expect(htmlFormatter("<p>Hello <b>world</b>!</p>")).toBe("<p>Hello <b>world</b>!</p>");
    });

    it("collapses multiline text-only content onto one line", () => {
        expect(htmlFormatter("<div>\n  <p>\n    Hello\n  </p>\n</div>")).toBe("<div>\n  <p>Hello</p>\n</div>");
    });

    it("handles closing tag indentation", () => {
        const result = htmlFormatter("<div><p>Hello</p></div>");
        const lines = result.split("\n");
        expect(lines.length).toBeGreaterThan(1);
    });
});