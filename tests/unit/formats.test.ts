import { describe, expect, it } from "vitest";
import { ALL_FORMATS, formatFromFileName, getLanguage, PREVIEWABLE_FORMATS } from "@/lib/constants/formats";
import { labelForFormat, seoForFormat } from "@/lib/format-labels";

describe("getLanguage", () => {
    it.each([
        ["react", "tsx"],
        ["svg", "xml"],
        ["android-xml", "xml"],
        ["golang", "go"],
        ["JSON", "json"],
        ["markdown", "markdown"],
    ])("maps %s to the %s editor language", (format, language) => {
        expect(getLanguage(format)).toBe(language);
    });
});

describe("formats", () => {
    it("lists every previewable format among all formats", () => {
        for (const format of PREVIEWABLE_FORMATS) {
            expect(ALL_FORMATS).toContain(format);
        }
    });

    it("has a human label for every previewable format", () => {
        for (const format of PREVIEWABLE_FORMATS) {
            expect(labelForFormat(format)).not.toBe(format);
        }
    });

    it("has a unique SEO title for every previewable format", () => {
        const titles = PREVIEWABLE_FORMATS.map((format) => seoForFormat(format).title);
        expect(new Set(titles).size).toBe(titles.length);
        for (const format of PREVIEWABLE_FORMATS) {
            expect(seoForFormat(format).description.length).toBeGreaterThan(40);
        }
    });
});

describe("formatFromFileName", () => {
    it("picks the editor language from the file extension", () => {
        expect(formatFromFileName("index.json")).toBe("json");
        expect(formatFromFileName("query.SQL")).toBe("sql");
        expect(formatFromFileName("script.py")).toBe("python");
        expect(formatFromFileName("App.tsx")).toBe("react");
        expect(formatFromFileName("notes.md")).toBe("markdown");
        expect(formatFromFileName("config.yml")).toBe("yaml");
    });

    it("leaves the language alone for unknown or missing extensions", () => {
        expect(formatFromFileName("README")).toBeNull();
        expect(formatFromFileName("draft.")).toBeNull();
        expect(formatFromFileName("archive.zip")).toBeNull();
    });

    it("maps every extension to a format the editor knows", () => {
        for (const name of ["a.html", "a.json", "a.yaml", "a.tsx", "a.md", "a.xml", "a.svg", "a.csv", "a.ts", "a.js", "a.css", "a.sql", "a.py", "a.go", "a.rs", "a.cpp", "a.java"]) {
            expect(ALL_FORMATS).toContain(formatFromFileName(name));
        }
    });
});
