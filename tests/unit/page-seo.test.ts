import { describe, expect, it } from "vitest";
import { LOCALES } from "@/lib/i18n";
import { INDEXABLE_PATHS } from "@/lib/i18n/locale-url";
import { everyPathHasEveryLocale, pageSeo } from "@/lib/i18n/page-seo";

describe("page SEO", () => {
    it("has a title and description for every indexable path in every locale", () => {
        expect(everyPathHasEveryLocale()).toBe(true);
        expect(INDEXABLE_PATHS.length).toBeGreaterThan(10);
        expect(LOCALES.map((locale) => locale.id)).toContain("ta");
        const home = pageSeo("/", "ta");
        expect(home.title.length).toBeGreaterThan(0);
        expect(home.description.length).toBeGreaterThan(0);
        expect(pageSeo("/json-formatter", "hi").title).toMatch(/JSON/);
    });
});
