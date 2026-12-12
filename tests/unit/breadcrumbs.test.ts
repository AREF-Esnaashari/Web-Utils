import { describe, expect, it } from "vitest";
import { getBreadcrumbs } from "@/lib/breadcrumbs";
import { TOOLS } from "@/lib/constants/tools";

describe("getBreadcrumbs", () => {
    it("is empty on the homepage", () => {
        expect(getBreadcrumbs("/")).toEqual([]);
    });

    it("uses each tool's registered name", () => {
        for (const tool of TOOLS) {
            expect(getBreadcrumbs(tool.href)).toEqual([{ label: tool.name, href: tool.href }]);
        }
    });

    it("labels known info pages", () => {
        expect(getBreadcrumbs("/about")).toEqual([{ label: "About", href: "/about" }]);
        expect(getBreadcrumbs("/privacy")).toEqual([{ label: "Privacy Policy", href: "/privacy" }]);
    });

    it("title-cases unknown paths and keeps format acronyms", () => {
        expect(getBreadcrumbs("/not-a-page")).toEqual([{ label: "Not A Page", href: "/not-a-page" }]);
        expect(getBreadcrumbs("/json-extra")).toEqual([{ label: "JSON Extra", href: "/json-extra" }]);
    });

    it("prefixes locale URLs and strips the locale for matching", () => {
        expect(getBreadcrumbs("/es/json-formatter")).toEqual([
            { label: "JSON Formatter & Validator", href: "/es/json-formatter" },
        ]);
        expect(getBreadcrumbs("/hi")).toEqual([]);
    });
});
