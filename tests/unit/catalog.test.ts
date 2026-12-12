import { describe, expect, it } from "vitest";
import { catalogStaticSlugs, isCatalogPath } from "@/lib/catalog";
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

    it("marks every catalog listing as available", () => {
        const catalogTools = TOOLS.filter((tool) => tool.id.startsWith("catalog-"));
        expect(catalogTools.length).toBeGreaterThan(700);
        expect(catalogTools.every((tool) => tool.status === "Available")).toBe(true);
        expect(IMPLEMENTED_CATALOG_SLUGS.size).toBeGreaterThanOrEqual(800);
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
    });
});
