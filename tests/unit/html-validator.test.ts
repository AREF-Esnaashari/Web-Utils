import { describe, expect, it } from "vitest";
import { validateHtml, validateHtmlIssues } from "@/lib/html-validator";

describe("HTML Validator", () => {
    it("validates proper HTML with complete structure", () => {
        const html = `<!DOCTYPE html>
<html>
<head>
    <title>Test</title>
</head>
<body>
    <p>Hello World</p>
</body>
</html>`;
        const result = validateHtml(html);
        expect(result).toBe("HTML is valid.");
    });

    it("detects missing DOCTYPE", () => {
        const html = `<html>
<head>
    <title>Test</title>
</head>
<body>
    <p>Hello World</p>
</body>
</html>`;
        const result = validateHtml(html);
        expect(result).toContain("Consider adding a DOCTYPE declaration.");
    });

    it("detects missing <html> tag", () => {
        const html = `<head>
    <title>Test</title>
</head>
<body>
    <p>Hello World</p>
</body>`;
        const result = validateHtml(html);
        expect(result).toContain("Missing <html> tag.");
    });

    it("detects missing <head> tag", () => {
        const html = `<!DOCTYPE html>
<html>
<body>
    <p>Hello World</p>
</body>
</html>`;
        const result = validateHtml(html);
        expect(result).toContain("Missing <head> tag.");
    });

    it("detects missing <body> tag", () => {
        const html = `<!DOCTYPE html>
<html>
<head>
    <title>Test</title>
</head>
</html>`;
        const result = validateHtml(html);
        expect(result).toContain("Missing <body> tag.");
    });

    it("detects unclosed <p> tag when </p> is removed", () => {
        const html = `<!DOCTYPE html>
<html>
<head>
    <title>Test</title>
</head>
<body>
    <p>Hello World</p>
</body>
</html>`;
        const badHtml = html.replace("</p>", "");
        const result = validateHtml(badHtml);
        expect(result).toContain("Unclosed tag <p>");
    });

    it("handles self-closing tags", () => {
        const html = `<!DOCTYPE html>
<html>
<head>
    <title>Test</title>
</head>
<body>
    <img src="test.jpg" alt="Test">
    <br>
    <input type="text">
</body>
</html>`;
        const result = validateHtml(html);
        expect(result).toBe("HTML is valid.");
    });

    it("flags empty input", () => {
        const result = validateHtml("");
        expect(result).toBe("Error: No HTML input provided.");
    });

    it("flags whitespace-only input", () => {
        const result = validateHtml("   ");
        expect(result).toBe("Error: No HTML input provided.");
    });

    it("validates minimal HTML document", () => {
        const html = `<!DOCTYPE html><html><head><title>Minimal</title></head><body><p>Hi</p></body></html>`;
        const result = validateHtml(html);
        expect(result).toBe("HTML is valid.");
    });

    it("reports multiple structural errors", () => {
        const html = `<html>
<head>
    <title>Test</title>
</head>
</html>`;
        const result = validateHtml(html);
        expect(result).toContain("Consider adding a DOCTYPE declaration.");
        expect(result).toContain("Missing <body> tag.");
        // <html> and <head> are present in this document, so they are not reported.
        expect(result).not.toContain("Missing <html> tag.");
        expect(result).not.toContain("Missing <head> tag.");
    });

    it("continues scanning past text, comments and the doctype to find tags", () => {
        const html = `<!DOCTYPE html>
<!-- a comment with <div> inside -->
<html>
<head><title>Test</title></head>
<body>1 < 2 and text before <p>Hi</p></body>
</html>`;
        expect(validateHtml(html)).toBe("HTML is valid.");
    });

    it("detects a mismatched closing tag", () => {
        const html = `<!DOCTYPE html>
<html>
<head><title>Test</title></head>
<body><p>Hi</div></body>
</html>`;
        expect(validateHtml(html)).toContain("Closing tag </div> does not match <p>");
    });

    it("detects an unexpected closing tag", () => {
        const html = `<!DOCTYPE html>
<html>
<head><title>Test</title></head>
<body></body>
</html>
</div>`;
        expect(validateHtml(html)).toContain("Unexpected closing tag </div>");
    });

    it("handles explicitly self-closing syntax", () => {
        const html = `<!DOCTYPE html>
<html>
<head><title>Test</title></head>
<body><span /><br /></body>
</html>`;
        expect(validateHtml(html)).toBe("HTML is valid.");
    });

    it("returns structured issues with line and column", () => {
        expect(validateHtmlIssues("<p>Hi")).toEqual(
            expect.arrayContaining([
                expect.objectContaining({ line: 1, col: 1, message: "Consider adding a DOCTYPE declaration." }),
                expect.objectContaining({ line: 1, col: 1, message: "Unclosed tag <p>" }),
            ]),
        );
        expect(validateHtmlIssues("")).toEqual([
            { line: 1, col: 1, message: "No HTML input provided." },
        ]);
    });
});