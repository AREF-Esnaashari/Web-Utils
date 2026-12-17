import { describe, expect, it } from "vitest";
import { generateRobotsTxt } from "@/lib/robots-txt";

const defaults = { userAgent: "*", allow: "", disallow: "", sitemap: "" };
describe("generateRobotsTxt", () => {
    it("generates a crawler group and sitemap", () => {
        expect(generateRobotsTxt({ userAgent: "Googlebot", allow: "/public", disallow: "/private\n/tmp", sitemap: "https://example.com/sitemap.xml" })).toBe("User-agent: Googlebot\nAllow: /public\nDisallow: /private\nDisallow: /tmp\n\nSitemap: https://example.com/sitemap.xml\n");
        expect(generateRobotsTxt(defaults)).toBe("User-agent: *\n");
    });
    it("rejects directive injection, invalid paths and unsafe sitemap URLs", () => {
        expect(() => generateRobotsTxt({ ...defaults, userAgent: "*\nDisallow: /" })).toThrow();
        expect(() => generateRobotsTxt({ ...defaults, disallow: "private" })).toThrow();
        expect(() => generateRobotsTxt({ ...defaults, sitemap: "javascript:alert(1)" })).toThrow();
    });
});
