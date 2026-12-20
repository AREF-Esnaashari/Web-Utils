import { describe, expect, it } from "vitest";
import { buildSitemapXml, isValidCalendarDate, MAX_SITEMAP_URLS } from "@/lib/sitemap-xml-generator";

describe("buildSitemapXml", () => {
    it("generates valid sitemap XML with optional fields and deduplication", () => {
        const res = buildSitemapXml(
            "https://example.com/\nhttps://example.com/about\nhttps://example.com/",
            { lastmod: "2026-12-20", changefreq: "weekly", priority: "0.8" },
        );
        expect(res.validCount).toBe(2);
        expect(res.invalidLines).toEqual([]);
        expect(res.warnings).toEqual([]);
        expect(res.xml).toContain("<loc>https://example.com/</loc>");
        expect(res.xml).toContain("<loc>https://example.com/about</loc>");
        expect(res.xml).toContain("<lastmod>2026-12-20</lastmod>");
        expect(res.xml).toContain("<changefreq>weekly</changefreq>");
        expect(res.xml).toContain("<priority>0.8</priority>");
    });

    it("skips invalid, non-http, and credentialed URLs and escapes XML entities", () => {
        const res = buildSitemapXml(
            "javascript:alert(1)\nhttps://user:pass@example.com/\nnot a url\nhttps://example.com/search?a=1&b=2",
        );
        expect(res.validCount).toBe(1);
        expect(res.invalidLines).toHaveLength(3);
        expect(res.xml).toContain("<loc>https://example.com/search?a=1&amp;b=2</loc>");
    });

    it("keeps each sitemap to a single host and warns on mixed-host URLs", () => {
        const res = buildSitemapXml("https://example.com/\nhttps://other.example.org/page");
        expect(res.validCount).toBe(1);
        expect(res.mismatchedHostLines).toEqual(["https://other.example.org/page"]);
        expect(res.warnings[0]).toContain("one host: example.com");
    });

    it("validates actual calendar dates for lastmod", () => {
        expect(isValidCalendarDate("2026-02-30")).toBe(false);
        expect(isValidCalendarDate("2024-02-29")).toBe(true);
        const res = buildSitemapXml("https://example.com/", { lastmod: "2026-02-30" });
        expect(res.xml).not.toContain("<lastmod>");
        expect(res.warnings[0]).toContain("2026-02-30");
    });

    it("enforces the 50,000 URL protocol limit", () => {
        const urls = Array.from({ length: MAX_SITEMAP_URLS + 5 }, (_, i) => `https://example.com/p/${i}`).join("\n");
        const res = buildSitemapXml(urls);
        expect(res.validCount).toBe(MAX_SITEMAP_URLS);
        expect(res.warnings.some((w) => w.includes("50,000 URLs"))).toBe(true);
    });
});
