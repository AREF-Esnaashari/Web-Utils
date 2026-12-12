import { describe, expect, it } from "vitest";
import { LOCALES, dictionaryKeys, localeDir, translate } from "@/lib/i18n";

describe("i18n", () => {
    it("lists only implemented locales", () => {
        expect(LOCALES.map((locale) => locale.id)).toEqual([
            "en", "es", "pt", "de", "fr", "it", "nl", "pl", "cs", "sv", "tr",
            "ru", "uk", "hi", "bn", "ta", "te", "mr", "gu", "kn", "ml", "pa",
            "ar", "ur", "fa", "he", "ja", "zh", "ko", "vi", "th", "id",
        ]);
        expect(LOCALES.every((locale) => "id" in locale && "label" in locale && !("dir" in locale))).toBe(true);
        expect(localeDir("ar")).toBe("rtl");
        expect(localeDir("en")).toBe("ltr");
        expect(localeDir("hi")).toBe("ltr");
    });

    it("keeps every locale in sync with English keys", () => {
        const english = dictionaryKeys("en");
        expect(english.length).toBeGreaterThan(10);
        for (const locale of LOCALES) {
            expect(dictionaryKeys(locale.id), locale.id).toEqual(english);
        }
    });

    it("substitutes variables and falls back to the key", () => {
        expect(translate("en", "sidebar.noMatch", { query: "xyz" })).toContain("xyz");
        expect(translate("en", "missing.path")).toBe("missing.path");
    });
});
