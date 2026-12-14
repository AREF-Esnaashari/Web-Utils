import { describe, expect, it } from "vitest";
import {
    catalogMetadata,
    catalogStaticSlugs,
    isAdsInventoryPath,
    isCatalogPath,
    isThinCatalogPath,
} from "@/lib/catalog";
import { toolMetadata } from "@/lib/tool-seo";
import robots from "@/app/robots";
import { catalogSpec } from "@/lib/catalog-kind";
import { runCatalogTool } from "@/lib/catalog-ops";
import { LOCALES } from "@/lib/i18n";
import { IMPLEMENTED_CATALOG_SLUGS, TOOLS } from "@/lib/constants/tools";

describe("catalog tools", () => {
    it("keeps locale ids and dedicated pages out of generated slugs", () => {
        const slugs = catalogStaticSlugs();
        expect(slugs.length).toBeGreaterThan(700);
        expect(slugs).not.toContain("merge-pdf");
        expect(slugs).toContain("bmi-calculator");
        for (const locale of LOCALES) {
            expect(slugs).not.toContain(locale.id);
        }
        expect(isCatalogPath("/bmi-calculator")).toBe(true);
        expect(isCatalogPath("/editor")).toBe(false);
        expect(isCatalogPath("/es")).toBe(false);
    });

    it("keeps dedicated catalog tools available and the rest coming soon", () => {
        const catalogTools = TOOLS.filter((tool) => tool.id.startsWith("catalog-"));
        expect(catalogTools.length).toBeGreaterThan(700);
        expect(IMPLEMENTED_CATALOG_SLUGS.size).toBe(19);
        const ready = catalogTools.filter((tool) => tool.status === "Available");
        const soon = catalogTools.filter((tool) => tool.status === "Coming Soon");
        expect(ready.every((tool) => IMPLEMENTED_CATALOG_SLUGS.has(tool.href.slice(1)))).toBe(true);
        expect(soon.length).toBeGreaterThan(700);
        expect(ready.length).toBe(IMPLEMENTED_CATALOG_SLUGS.size);
    });

    it("gives every catalog slug a SoftwareApplication layout", async () => {
        const { readdirSync, existsSync, readFileSync } = await import("node:fs");
        const { join } = await import("node:path");
        const app = join(process.cwd(), "app");
        const slugs = catalogStaticSlugs();
        const missing: string[] = [];
        for (const slug of slugs.slice(0, slugs.length)) {
            const layout = join(app, slug, "layout.tsx");
            if (!existsSync(layout)) {
                missing.push(slug);
                continue;
            }
            const source = readFileSync(layout, "utf8");
            if (!source.includes("ToolSeoLayout") && !source.includes("SoftwareApplication")) {
                missing.push(slug);
            }
        }
        expect(missing, missing.slice(0, 8).join(", ")).toEqual([]);
        const sample = readFileSync(join(app, "bmi-calculator", "layout.tsx"), "utf8");
        expect(sample).toContain("ToolSeoLayout");
        expect(sample).toContain("featureList");
        expect(sample).toContain('path: "/bmi-calculator"');
        expect(readdirSync(app).length).toBeGreaterThan(800);
        for (const slug of ["ai-image-checker", "api-client", "merge-pdf", "json-formatter", "typing-speed-test", "uml"]) {
            const source = readFileSync(join(app, slug, "layout.tsx"), "utf8");
            expect(source, slug).toContain("ToolSeoLayout");
            expect(source, slug).toContain("featureList");
        }
    });

    it("runs text and calculator catalog ops locally", async () => {
        expect(catalogSpec("word-counter").ui).toBe("text");
        expect(catalogSpec("bmi-calculator").ui).toBe("form");
        const words = await runCatalogTool("word-counter", { files: [], text: "one two three", fields: {} });
        expect(words.text).toMatch(/words/i);
        const bmi = await runCatalogTool("bmi-calculator", { files: [], text: "", fields: { a: "70", b: "175" } });
        expect(bmi.text).toMatch(/22\.9/);
        const reversed = await runCatalogTool("reverse-text", { files: [], text: "abc", fields: {} });
        expect(reversed.text).toBe("cba");
        const ipv6 = await runCatalogTool("ipv6-calculator", { files: [], text: "2001:db8:abcd:1234::1/64", fields: {} });
        expect(ipv6.text).toContain("Network: 2001:db8:abcd:1234::/64");
        expect(ipv6.text).toContain("Total addresses: 18,446,744,073,709,551,616 (2^64)");
    });

    it("keeps Coming Soon catalog pages out of search and ads", () => {
        expect(isThinCatalogPath("/bmi-calculator")).toBe(true);
        expect(isThinCatalogPath("/word-counter")).toBe(false);
        expect(isThinCatalogPath("/editor")).toBe(false);
        expect(isThinCatalogPath("/")).toBe(false);
        expect(catalogMetadata("bmi-calculator").robots).toMatchObject({ index: false, follow: false });
        expect(catalogMetadata("word-counter").robots).toMatchObject({ index: true, follow: true });
        expect(
            toolMetadata({
                path: "/editor",
                title: "Editor",
                description: "Code editor",
                keywords: ["editor"],
                applicationCategory: "DeveloperApplication",
                featureList: ["Edit code"],
            }).robots,
        ).toMatchObject({ index: true, follow: true });
        expect(
            toolMetadata({
                path: "/bmi-calculator",
                title: "BMI Calculator",
                description: "Coming soon",
                keywords: ["bmi"],
                applicationCategory: "UtilitiesApplication",
                featureList: ["Coming soon"],
            }).robots,
        ).toMatchObject({ index: false, follow: false });
        expect(isAdsInventoryPath("/")).toBe(true);
        expect(isAdsInventoryPath("/word-counter")).toBe(true);
        expect(isAdsInventoryPath("/editor")).toBe(true);
        expect(isAdsInventoryPath("/bmi-calculator")).toBe(false);
        expect(isAdsInventoryPath("/settings")).toBe(false);
        const rules = robots().rules;
        const rule = Array.isArray(rules) ? rules[0] : rules;
        const disallow = rule.disallow;
        const disallowed = Array.isArray(disallow) ? disallow : [disallow];
        expect(disallowed).toContain("/bmi-calculator");
        expect(disallowed).toContain("/settings");
        expect(disallowed).not.toContain("/word-counter");
        expect(disallowed).not.toContain("/editor");
    });

    it("gives each catalog tool its own page component", async () => {
        const { existsSync, readFileSync } = await import("node:fs");
        const { join } = await import("node:path");
        const uppercasePage = readFileSync(join(process.cwd(), "app/uppercase/page.tsx"), "utf8");
        expect(uppercasePage).not.toContain("CatalogToolPage");
        expect(uppercasePage).toContain("UppercasePage");
        expect(uppercasePage).toContain("@/components/tools/uppercase");
        const bmiPage = readFileSync(join(process.cwd(), "app/bmi-calculator/page.tsx"), "utf8");
        expect(bmiPage).toContain("BmiCalculatorPage");
        expect(existsSync(join(process.cwd(), "components/tools/uppercase.tsx"))).toBe(true);
        expect(existsSync(join(process.cwd(), "components/tools/bmi-calculator.tsx"))).toBe(true);
        expect(existsSync(join(process.cwd(), "components/tools/reverse-text.tsx"))).toBe(true);
        const { uppercase } = await import("@/lib/tools/text");
        const { bmiCalculator } = await import("@/lib/tools/calc");
        expect(uppercase("abc")).toBe("ABC");
        expect(bmiCalculator({ a: "70", b: "175" })).toMatch(/22\.9/);
    });
});
