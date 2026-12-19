import { describe, expect, it } from "vitest";
import { DICTIONARIES, LOCALES, dictionaryKeys, filterLocales, localeDir, localizedToolName, translate } from "@/lib/i18n";
import { softwareApplicationJsonLd } from "@/lib/seo/tool-seo";

describe("i18n", () => {
    it("lists only implemented locales", () => {
        expect(LOCALES.map((locale) => locale.id)).toEqual([
            "en", "es", "pt", "de", "fr", "it", "nl", "pl", "cs", "sv", "tr",
            "ru", "uk", "hi", "bn", "ta", "te", "mr", "gu", "kn", "ml", "pa",
            "ar", "ur", "fa", "he", "ja", "zh", "ko", "vi", "th", "id",
            "da", "no", "fi", "ro", "hu", "el", "ms", "tl", "sw", "ne",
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

    it("filters languages by name and code", () => {
        expect(filterLocales("").map((locale) => locale.id)).toEqual(LOCALES.map((locale) => locale.id));
        expect(filterLocales("ja").map((locale) => locale.id)).toEqual(["ja"]);
        expect(filterLocales("Español").map((locale) => locale.id)).toEqual(["es"]);
        expect(filterLocales("xyz").length).toBe(0);
    });

    it("translates homepage copy when the locale changes", () => {
        expect(translate("en", "home.title")).toBe("Free browser tools.");
        expect(translate("en", "home.subtitle")).toBe("PDF, images, code and data. Offline, no uploads.");
        expect(translate("en", "home.kicker")).toBe("home.kicker");
        expect(translate("es", "home.title")).toBe("Herramientas gratis en el navegador.");
        expect(translate("es", "home.title")).not.toBe(translate("en", "home.title"));
        expect(translate("es", "home.subtitle")).not.toBe(translate("en", "home.subtitle"));
        expect(translate("ja", "home.all")).toBe("すべて");
        expect(translate("ar", "home.ready")).toBe("جاهز");
        expect(translate("es", "home.cookieAccept")).toBe("Aceptar");
    });

    it("does not leak English-only or cross-language text for Kannada and other non-Hindi locales", () => {
        // Devanagari letters/vowels/digits (excluding shared danda U+0964-0965)
        const devanagariRe = /[\u0900-\u0963\u0966-\u097F]/;
        for (const id of ["kn", "ta", "te", "ml", "gu", "pa", "bn"] as const) {
            const serialized = JSON.stringify(DICTIONARIES[id]);
            expect(devanagariRe.test(serialized), `${id} dictionary leaked Devanagari`).toBe(false);
            expect(devanagariRe.test(localizedToolName(id, "Merge PDF")), `${id} tool name leaked Devanagari`).toBe(false);
        }
        expect(translate("kn", "home.adsTitle")).toMatch(/[\u0C80-\u0CFF]/);
        expect(translate("kn", "categoryDesc.core")).toMatch(/[\u0C80-\u0CFF]/);
        expect(translate("kn", "catalog.dropFiles")).toMatch(/[\u0C80-\u0CFF]/);
        expect(translate("kn", "catalog.chooseFile")).toMatch(/[\u0C80-\u0CFF]/);
        expect(translate("kn", "catalog.dropFiles")).not.toBe(translate("hi", "catalog.dropFiles"));
        expect(translate("kn", "catalog.run")).not.toBe(translate("hi", "catalog.run"));
        expect(localizedToolName("kn", "Merge PDF")).toMatch(/[\u0C80-\u0CFF]/);
        expect(localizedToolName("kn", "Merge PDF")).not.toMatch(devanagariRe);
        expect(localizedToolName("kn", "Code Editor")).toMatch(/[\u0C80-\u0CFF]/);
        expect(localizedToolName("kn", "Code Editor")).not.toBe(localizedToolName("hi", "Code Editor"));
        expect(localizedToolName("kn", "Code Editor")).not.toMatch(devanagariRe);

        const coreNames = [
            "Quick Draw", "Code Editor", "Epoch Converter", "Password Generator & Checker",
            "UUID Generator", "Dummy File Generator", "SQL Visualizer", "Video Editor",
            "Image Editor", "QR Code Generator", "API Client", "Digital Signature",
            "HTML Viewer & Live Preview", "JSON Formatter & Validator", "Merge PDF",
        ];
        for (const name of coreNames) {
            const knName = localizedToolName("kn", name);
            const hiName = localizedToolName("hi", name);
            expect(devanagariRe.test(knName), `kn "${name}" leaked Devanagari: ${knName}`).toBe(false);
            expect(knName, `kn "${name}" copied Hindi`).not.toBe(hiName);
        }

        // No Hebrew/Arabic, Korean/Japanese, or Thai/Chinese cross-leaks
        expect(JSON.stringify(DICTIONARIES.he)).not.toMatch(/[\u0600-\u06FF]/);
        expect(JSON.stringify(DICTIONARIES.ko)).not.toMatch(/[\u3040-\u30FF]/);
        expect(JSON.stringify(DICTIONARIES.th)).not.toMatch(/[\u4E00-\u9FFF]/);
    });

    it("builds SoftwareApplication JSON-LD with offers and featureList", () => {
        const jsonLd = softwareApplicationJsonLd({
            path: "/merge-pdf",
            title: "Merge PDF",
            description: "Combine PDF files in your browser.",
            keywords: ["merge pdf"],
            applicationCategory: "UtilitiesApplication",
            featureList: ["Combine multiple PDF files", "Nothing is uploaded"],
        });
        expect(jsonLd["@type"]).toBe("SoftwareApplication");
        expect(jsonLd.url).toBe("https://webutils.site/merge-pdf");
        expect(jsonLd.offers).toEqual({ "@type": "Offer", price: "0", priceCurrency: "USD" });
        expect(jsonLd.featureList.length).toBeGreaterThan(1);
        expect(jsonLd.isAccessibleForFree).toBe(true);
    });

    it("does not leave English chrome in non-English locales", () => {
        const keys = [
            "home.cookieBanner",
            "home.tryDifferent",
            "categoryDesc.core",
            "settings.title",
            "nav.languageSearch",
        ] as const;
        for (const id of LOCALES.map((locale) => locale.id).filter((id) => id !== "en")) {
            for (const key of keys) {
                expect(translate(id, key), `${id} ${key}`).not.toBe(translate("en", key));
            }
        }
    });

    it("keeps catalog chrome in the locale script instead of leftover English", () => {
        expect(translate("en", "catalog.dropFiles")).toBe("Drop files");
        expect(translate("en", "catalog.chooseFile")).toBe("Choose file");
        for (const id of LOCALES.map((locale) => locale.id).filter((id) => id !== "en")) {
            expect(translate(id, "catalog.dropFiles"), `${id} catalog.dropFiles`).not.toBe("Drop files");
            expect(translate(id, "catalog.run"), `${id} catalog.run`).not.toBe("Run");
            expect(translate(id, "catalog.chooseFile"), `${id} catalog.chooseFile`).not.toBe("Choose file");
        }
    });
});
