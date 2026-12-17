import { describe, expect, it } from "vitest";
import { runCatalogText } from "@/lib/catalog-text";
import { generateRobotsTxt } from "@/lib/robots-txt";

const defaults = { userAgent: "*", allow: "", disallow: "", sitemap: "" };

describe("generateRobotsTxt", () => {
    it("generates a crawler group and sitemap", () => {
        expect(
            generateRobotsTxt({
                userAgent: "Googlebot",
                allow: "/public",
                disallow: "/private\n/tmp",
                sitemap: "https://example.com/sitemap.xml",
            }),
        ).toBe("User-agent: Googlebot\nAllow: /public\nDisallow: /private\nDisallow: /tmp\n\nSitemap: https://example.com/sitemap.xml\n");
    });

    it("emits an empty Disallow when there are no rules", () => {
        expect(generateRobotsTxt(defaults)).toBe("User-agent: *\nDisallow:\n");
        expect(generateRobotsTxt({ ...defaults, sitemap: "https://example.com/s.xml" })).toBe(
            "User-agent: *\nDisallow:\n\nSitemap: https://example.com/s.xml\n",
        );
    });

    it("trims input, skips blank lines, accepts CRLF and keeps wildcards", () => {
        expect(generateRobotsTxt({ ...defaults, userAgent: "  Bingbot-News ", disallow: "\r\n  /*.pdf$  \r\n\r\n/search?q=*\r\n" })).toBe(
            "User-agent: Bingbot-News\nDisallow: /*.pdf$\nDisallow: /search?q=*\n",
        );
    });

    it("rejects directive injection and invalid user agents", () => {
        expect(() => generateRobotsTxt({ ...defaults, userAgent: "*\nDisallow: /" })).toThrow(/crawler name/);
        expect(() => generateRobotsTxt({ ...defaults, userAgent: "" })).toThrow(/crawler name/);
        expect(() => generateRobotsTxt({ ...defaults, userAgent: "Google bot" })).toThrow(/crawler name/);
    });

    it("rejects invalid paths", () => {
        expect(() => generateRobotsTxt({ ...defaults, disallow: "private" })).toThrow(/Disallow paths must start with \//);
        expect(() => generateRobotsTxt({ ...defaults, allow: "/a b" })).toThrow(/Allow paths/);
        expect(() => generateRobotsTxt({ ...defaults, allow: "/a#b" })).toThrow(/Allow paths/);
    });

    it("rejects unsafe or relative sitemap URLs", () => {
        expect(() => generateRobotsTxt({ ...defaults, sitemap: "javascript:alert(1)" })).toThrow(/HTTP or HTTPS/);
        expect(() => generateRobotsTxt({ ...defaults, sitemap: "/sitemap.xml" })).toThrow(/HTTP or HTTPS/);
        expect(() => generateRobotsTxt({ ...defaults, sitemap: "https://user:pw@example.com/s.xml" })).toThrow(/credentials/);
        expect(() => generateRobotsTxt({ ...defaults, sitemap: "https://example.com/s.xml#top" })).toThrow(/fragment/);
    });
});

describe("robots-txt-generator catalog runner", () => {
    it("uses the text as disallow paths and reads optional fields", () => {
        expect(runCatalogText("robots-txt-generator", "/admin")).toBe("User-agent: *\nDisallow: /admin\n");
        expect(
            runCatalogText("robots-txt-generator", "", { userAgent: "Googlebot", allow: "/", sitemap: "https://example.com/s.xml" }),
        ).toBe("User-agent: Googlebot\nAllow: /\n\nSitemap: https://example.com/s.xml\n");
    });
});
