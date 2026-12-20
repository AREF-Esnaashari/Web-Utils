import { describe, expect, it } from "vitest";
import { buildSitemapXml } from "@/lib/sitemap-xml-generator";

describe("buildSitemapXml", () => {
    it("generates valid sitemap XML with optional fields and deduplication", () => {
        const res = buildSitemapXml(
            "https://example.com/\nhttps://example.com/about\nhttps://example.com/",
            { lastmod: "2026-12-20", changefreq: "weekly", priority: "0.8" },
        );
        expect(res.validCount).toBe(2);
        expect(res.invalidLines).toEqual([]);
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
});
