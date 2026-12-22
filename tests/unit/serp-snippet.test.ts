import { describe, expect, it } from "vitest";
import { buildSerpPreview, serpMetaTags, textWidthPx, truncateToWidth, urlBreadcrumb } from "@/lib/serp-snippet";

describe("textWidthPx", () => {
    it("measures narrow and wide glyphs differently", () => {
        expect(textWidthPx("iiii", 20)).toBeLessThan(textWidthPx("WWWW", 20));
        expect(textWidthPx("", 20)).toBe(0);
        expect(textWidthPx("a", 1000)).toBe(556);
    });
});

describe("truncateToWidth", () => {
    it("keeps text that fits", () => {
        const r = truncateToWidth("Short title", 600, 20);
        expect(r).toMatchObject({ text: "Short title", truncated: false });
    });

    it("cuts long text at a word boundary with an ellipsis", () => {
        const long = "This is a very long page title that keeps going well past the limit of the result";
        const r = truncateToWidth(long, 600, 20);
        expect(r.truncated).toBe(true);
        expect(r.text.endsWith(" ...")).toBe(true);
        expect(r.widthPx).toBeLessThanOrEqual(600);
        expect(long.startsWith(r.text.replace(/ \.\.\.$/, ""))).toBe(true);
    });

    it("collapses whitespace", () => {
        expect(truncateToWidth("  a   b  ", 600, 20).text).toBe("a b");
    });

    it("cuts a single unbroken word", () => {
        const r = truncateToWidth("W".repeat(200), 600, 20);
        expect(r.truncated).toBe(true);
        expect(r.widthPx).toBeLessThanOrEqual(600);
    });
});

describe("urlBreadcrumb", () => {
    it("splits path segments", () => {
        expect(urlBreadcrumb("https://www.example.com/blog/my%20post")).toEqual({
            site: "https://www.example.com",
            host: "example.com",
            crumbs: ["blog", "my post"],
        });
    });

    it("rejects invalid or non-http URLs", () => {
        expect(urlBreadcrumb("example.com")).toBeNull();
        expect(urlBreadcrumb("ftp://example.com")).toBeNull();
    });
});

describe("buildSerpPreview", () => {
    it("flags missing fields and bad URLs", () => {
        const p = buildSerpPreview({ title: "", url: "nope", description: "", device: "desktop" });
        expect(p.warnings.map((w) => w.level)).toEqual(["error", "warning", "error"]);
    });

    it("uses a tighter description limit on mobile", () => {
        const description = "word ".repeat(25);
        const desktop = buildSerpPreview({ title: "A good title for testing purposes", url: "", description, device: "desktop" });
        const mobile = buildSerpPreview({ title: "A good title for testing purposes", url: "", description, device: "mobile" });
        expect(desktop.description.truncated).toBe(false);
        expect(mobile.description.truncated).toBe(true);
    });
});

describe("serpMetaTags", () => {
    it("escapes HTML", () => {
        expect(serpMetaTags('A "quote" <b>', "x & y")).toBe(
            '<title>A &quot;quote&quot; &lt;b&gt;</title>\n<meta name="description" content="x &amp; y">',
        );
        expect(serpMetaTags("", "")).toBe("");
    });
});
