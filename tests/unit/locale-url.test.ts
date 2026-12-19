import { describe, expect, it } from "vitest";
import { LOCALES } from "@/lib/i18n";
import {
    INDEXABLE_PATHS,
    englishFallbackPath,
    RANKING_LOCALES,
    hreflangCode,
    languageAlternates,
    localeFromPathname,
    localeStaticParams,
    metadataAlternates,
    pathForLocale,
    pathFromSlug,
    stripLocalePrefix,
} from "@/lib/i18n/locale-url";

describe("locale URLs", () => {
    it("keeps English unprefixed and prefixes every other locale", () => {
        expect(pathForLocale("en", "/json-formatter")).toBe("/json-formatter");
        expect(pathForLocale("es", "/json-formatter")).toBe("/es/json-formatter");
        expect(pathForLocale("ta", "/")).toBe("/ta");
        expect(pathForLocale("en", "/")).toBe("/");
        expect(pathForLocale("es", "/bmi-calculator")).toBe("/bmi-calculator");
        expect(pathForLocale("pt", "/merge-pdf")).toBe("/merge-pdf");
    });

    it("reads locale from the path and never treats English as a prefix", () => {
        expect(localeFromPathname("/es/editor")).toBe("es");
        expect(localeFromPathname("/en/editor")).toBe(null);
        expect(localeFromPathname("/json-formatter")).toBe(null);
        expect(stripLocalePrefix("/hi/password")).toBe("/password");
        expect(stripLocalePrefix("/ar")).toBe("/");
    });

    it("builds a complete hreflang map with x-default on English", () => {
        const languages = languageAlternates("/json-formatter");
        expect(languages["x-default"]).toBe("/json-formatter");
        expect(languages.en).toBe("/json-formatter");
        expect(languages.es).toBe("/es/json-formatter");
        expect(languages["zh-Hans"]).toBe("/zh/json-formatter");
        expect(hreflangCode("zh")).toBe("zh-Hans");
        expect(Object.keys(languages)).toHaveLength(LOCALES.length + 1);
        expect(metadataAlternates("/es/json-formatter").canonical).toBe("/json-formatter");
    });

    it("emits static params for every ranking locale and localized path", () => {
        const params = localeStaticParams();
        expect(RANKING_LOCALES).not.toContain("en");
        expect(params.some((item) => item.locale === "en")).toBe(false);
        expect(params).toContainEqual({ locale: "es", slug: [] });
        expect(params).toContainEqual({ locale: "ta", slug: ["json-formatter"] });
        expect(params).toContainEqual({ locale: "hi", slug: ["settings"] });
        expect(pathFromSlug(undefined)).toBe("/");
        expect(pathFromSlug(["docs"])).toBe("/docs");
        expect(INDEXABLE_PATHS).toContain("/");
        expect(localeStaticParams()).toBe(localeStaticParams());
        expect(params.some((item) => item.slug[0] === "bmi-calculator")).toBe(false);
    });
});

describe("englishFallbackPath", () => {
    it("sends a locale URL for an English-only tool to the English page", () => {
        expect(englishFallbackPath("/fr/base64")).toBe("/base64");
        expect(englishFallbackPath("/de/word-counter/")).toBe("/word-counter");
    });

    it("leaves translated pages, English URLs and unknown pages alone", () => {
        expect(englishFallbackPath("/fr/json-formatter")).toBeNull();
        expect(englishFallbackPath("/fr")).toBeNull();
        expect(englishFallbackPath("/base64")).toBeNull();
        expect(englishFallbackPath("/fr/no-such-tool")).toBeNull();
        expect(englishFallbackPath("/xx/base64")).toBeNull();
    });

    it("never points at a page that has its own locale URL", () => {
        for (const path of INDEXABLE_PATHS) expect(englishFallbackPath(`/fr${path === "/" ? "" : path}`)).toBeNull();
    });
});
