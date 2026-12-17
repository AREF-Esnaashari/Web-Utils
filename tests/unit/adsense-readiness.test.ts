import { describe, expect, it } from "vitest";
import { isAdsInventoryPath, isCatalogPath, isThinCatalogPath } from "@/lib/catalog";
import { IMPLEMENTED_CATALOG_SLUGS, LISTED_TOOLS, TOOLS } from "@/lib/constants/tools";
import { TOOLBOX_CATALOG } from "@/lib/constants/toolbox-catalog";
import { TOOL_SEO_CONTENT } from "@/data/tool-seo-content";

// Google Publisher Policies: no ads on screens "without publisher-content or with low-value
// content" or "under construction". These guard the site-wide rules that keep it eligible.
describe("AdSense readiness", () => {
    it("gives every indexable, ad-eligible catalog tool real help content", () => {
        const thinButIndexable = TOOLBOX_CATALOG.map((entry) => `/${entry.slug}`).filter(
            (path) => !isThinCatalogPath(path) && !TOOL_SEO_CONTENT[path],
        );
        expect(thinButIndexable, "add a TOOL_SEO_CONTENT entry (what, steps, errors, FAQ) for these").toEqual([]);
    });

    it("only marks working tools as dedicated, indexable pages", () => {
        // Core routes that share a catalog slug (json-formatter, svg-viewer, …) are not catalog pages.
        const placeholders = TOOLBOX_CATALOG.filter((entry) => {
            const path = `/${entry.slug}`;
            return isCatalogPath(path) && !isThinCatalogPath(path) && !IMPLEMENTED_CATALOG_SLUGS.has(entry.slug);
        }).map((entry) => entry.slug);
        expect(placeholders).toEqual([]);
    });

    it("never serves ads on Coming Soon placeholders", () => {
        const comingSoon = TOOLS.filter((tool) => tool.status !== "Available" && tool.id.startsWith("catalog-"));
        expect(comingSoon.length).toBeGreaterThan(0);
        expect(comingSoon.filter((tool) => isAdsInventoryPath(tool.href)).map((tool) => tool.href)).toEqual([]);
    });

    it("lists only working tools in navigation", () => {
        expect(LISTED_TOOLS.length).toBeGreaterThan(50);
        expect(LISTED_TOOLS.every((tool) => tool.status === "Available")).toBe(true);
    });
});
