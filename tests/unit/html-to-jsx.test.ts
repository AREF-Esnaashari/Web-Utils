import { describe, expect, it } from "vitest";
import { htmlToJsx } from "@/lib/tools/developer";

describe("htmlToJsx", () => {
    it("converts simple div to JSX", () => {
        expect(htmlToJsx("<div>Hello</div>")).toBe("<div>Hello</div>");
    });

    it("converts div with class to JSX with className", () => {
        expect(htmlToJsx('<div class="container">Hello</div>')).toBe(
            '<div className="container">Hello</div>'
        );
    });

    it("converts paragraph tag", () => {
        expect(htmlToJsx("<p>World</p>")).toBe("<p>World</p>");
    });

    it("converts span with style", () => {
        expect(htmlToJsx('<span style="color: red;">text</span>')).toBe(
            '<span style={{ color: "red" }}>text</span>'
        );
    });

    it("converts nested elements", () => {
        expect(htmlToJsx("<div><h1>Title</h1><p>Paragraph</p></div>")).toBe(
            "<div><h1>Title</h1><p>Paragraph</p></div>"
        );
    });

    it("converts self-closing br tag", () => {
        expect(htmlToJsx("<br/>")).toBe("<br />");
    });

    it("converts self-closing hr tag", () => {
        expect(htmlToJsx("<hr/>")).toBe("<hr />");
    });

    it("converts img tag", () => {
        expect(htmlToJsx('<img src="test.jpg" alt="Test" />')).toBe(
            '<img src="test.jpg" alt="Test" />'
        );
    });

    it("converts multiple attributes", () => {
        expect(htmlToJsx('<a href="https://example.com" class="link">Link</a>')).toBe(
            '<a href="https://example.com" className="link">Link</a>'
        );
    });

    it("converts h1 through h6 tags", () => {
        expect(htmlToJsx("<h1>Heading</h1>")).toBe("<h1>Heading</h1>");
        expect(htmlToJsx("<h2>Heading</h2>")).toBe("<h2>Heading</h2>");
        expect(htmlToJsx("<h3>Heading</h3>")).toBe("<h3>Heading</h3>");
        expect(htmlToJsx("<h4>Heading</h4>")).toBe("<h4>Heading</h4>");
        expect(htmlToJsx("<h5>Heading</h5>")).toBe("<h5>Heading</h5>");
        expect(htmlToJsx("<h6>Heading</h6>")).toBe("<h6>Heading</h6>");
    });

    it("handles empty input", () => {
        expect(htmlToJsx("")).toBe("");
    });

    it("handles whitespace-only input", () => {
        expect(htmlToJsx("   ")).toBe("");
    });

    it("converts div with id attribute", () => {
        expect(htmlToJsx('<div id="main">Content</div>')).toBe(
            '<div id="main">Content</div>'
        );
    });

    it("converts inline style with multiple properties", () => {
        expect(htmlToJsx('<div style="color: red; font-size: 14px;">Text</div>')).toBe(
            '<div style={{ color: "red", fontSize: "14px" }}>Text</div>'
        );
    });

    it("converts list items", () => {
        expect(htmlToJsx("<ul><li>Item 1</li><li>Item 2</li></ul>")).toBe(
            "<ul><li>Item 1</li><li>Item 2</li></ul>"
        );
    });

    it("converts mixed content with text and tags", () => {
        expect(htmlToJsx("<div>Hello <span>world</span>!</div>")).toBe(
            "<div>Hello <span>world</span>!</div>"
        );
    });

    it("converts paragraph with class and id", () => {
        expect(htmlToJsx('<p class="lead" id="intro">Introduction</p>')).toBe(
            '<p className="lead" id="intro">Introduction</p>'
        );
    });

    it("converts complex nested structure", () => {
        const input = "<div class='container'><h1>Title</h1><p class='desc'>Description</p></div>";
        expect(htmlToJsx(input)).toBe("<div className='container'><h1>Title</h1><p className='desc'>Description</p></div>");
    });

    it("preserves numeric entities", () => {
        expect(htmlToJsx("&#65;")).toBe("&#65;");
    });

    it("converts blockquote tag", () => {
        expect(htmlToJsx("<blockquote>Quote</blockquote>")).toBe(
            "<blockquote>Quote</blockquote>"
        );
    });

    it("converts code tag", () => {
        expect(htmlToJsx("<code>code</code>")).toBe("<code>code</code>");
    });

    it("converts table structure", () => {
        expect(htmlToJsx("<table><tr><td>Cell</td></tr></table>")).toBe(
            "<table><tr><td>Cell</td></tr></table>"
        );
    });

    it("turns a style string into a style object", () => {
        expect(htmlToJsx('<div style="font-size: 12px; background-color:#fff; --gap: 4px">x</div>')).toBe(
            '<div style={{ fontSize: "12px", backgroundColor: "#fff", "--gap": "4px" }}>x</div>'
        );
    });

    it("renames HTML attributes to their React names", () => {
        expect(htmlToJsx('<td colspan="2" tabindex="0">a</td>')).toBe('<td colSpan="2" tabIndex="0">a</td>');
        expect(htmlToJsx('<input readonly maxlength="5" />')).toBe('<input readOnly maxLength="5" />');
        expect(htmlToJsx('<svg viewBox="0 0 1 1"><path stroke-width="2" /></svg>')).toBe('<svg viewBox="0 0 1 1"><path strokeWidth="2" /></svg>');
    });

    it("keeps data- and aria- attributes hyphenated", () => {
        expect(htmlToJsx('<button data-id="1" aria-label="Close">x</button>')).toBe('<button data-id="1" aria-label="Close">x</button>');
    });

    it("turns inline event handlers into functions", () => {
        expect(htmlToJsx('<button onclick="save();">Save</button>')).toBe('<button onClick={() => { save() }}>Save</button>');
    });

    it("turns comments into JSX comments and escapes braces in text", () => {
        expect(htmlToJsx('<p><!-- note -->a {b}</p>')).toBe("<p>{/* note */}a {'{'}b{'}'}</p>");
    });
});
