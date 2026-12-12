import { describe, expect, it } from "vitest";
import { CATALOG_CATEGORY_IDS, TOOLBOX_CATALOG } from "@/lib/constants/toolbox-catalog";
import { IMPLEMENTED_CATALOG_SLUGS, TOOLS, TOOL_CATEGORIES } from "@/lib/constants/tools";

describe("toolbox catalog", () => {
    it("lists at least 800 unique tools with original copy", () => {
        const slugs = TOOLBOX_CATALOG.map((entry) => entry.slug);
        expect(slugs.length).toBeGreaterThanOrEqual(800);
        expect(new Set(slugs).size).toBe(slugs.length);
        const blob = JSON.stringify(TOOLBOX_CATALOG);
        expect(blob).not.toMatch(/jellykit|openjellykit|open jellykit/i);
        for (const entry of TOOLBOX_CATALOG) {
            expect(CATALOG_CATEGORY_IDS).toContain(entry.category);
            expect(entry.name.length).toBeGreaterThan(1);
            expect(entry.description).toMatch(/browser|device/i);
        }
    });

    it("registers catalog tools in the homepage list", () => {
        expect(TOOLS.length).toBeGreaterThan(800);
        expect(TOOL_CATEGORIES.some((category) => category.id === "pdf")).toBe(true);
        for (const slug of IMPLEMENTED_CATALOG_SLUGS) {
            const tool = TOOLS.find((item) => item.href === `/${slug}`);
            expect(tool, slug).toBeTruthy();
            expect(tool?.status).toBe("Available");
        }
    });
});
