import { describe, expect, it } from "vitest";
import { LANGUAGES, getGrammar } from "@/app/code-video/_components/languages";
import { THEMES, getTheme } from "@/app/code-video/_components/themes";
import { buildRenderModel } from "@/app/code-video/_components/renderer";

describe("code-video languages and themes", () => {
    it("registers a unique grammar for every language", () => {
        const ids = LANGUAGES.map((l) => l.id);
        expect(new Set(ids).size).toBe(ids.length);
        for (const lang of LANGUAGES) {
            expect(getGrammar(lang.id), lang.id).toBeTruthy();
        }
    });

    it("looks up themes by id and falls back", () => {
        const ids = THEMES.map((t) => t.id);
        expect(new Set(ids).size).toBe(ids.length);
        expect(getTheme(THEMES[0].id).id).toBe(THEMES[0].id);
        expect(getTheme("missing").id).toBe(THEMES[0].id);
    });
});

describe("buildRenderModel", () => {
    it("tokenizes code and produces a deterministic duration", () => {
        const a = buildRenderModel("const x = 1;", "javascript", getTheme("midnight"), 12);
        const b = buildRenderModel("const x = 1;", "javascript", getTheme("midnight"), 12);
        expect(a.chars.map((c) => c.ch).join("")).toBe("const x = 1;");
        expect(a.totalDuration).toBeGreaterThan(0);
        expect(a.totalDuration).toBe(b.totalDuration);
        expect(a.cumTime).toHaveLength(a.chars.length);
    });
});
