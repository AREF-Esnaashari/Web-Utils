import { describe, expect, it } from "vitest";
import { FANCY_STYLES, FANCY_TEXT_MAX_LENGTH, fancyText, generateFancyVariants } from "@/lib/fancy-text-generator";

describe("fancyText", () => {
    it("maps letters and digits to bold", () => {
        expect(fancyText("Ab1", "bold")).toBe("𝐀𝐛𝟏");
    });

    it("uses letterlike exceptions for reserved code points", () => {
        expect(fancyText("h", "italic")).toBe("ℎ");
        expect(fancyText("BEe", "script")).toBe("ℬℰℯ");
        expect(fancyText("CR", "double-struck")).toBe("ℂℝ");
        expect(fancyText("Z", "fraktur")).toBe("ℨ");
    });

    it("passes unsupported characters through", () => {
        expect(fancyText("é, 🙂!", "bold")).toBe("é, 🙂!");
        expect(fancyText("a1", "italic")).toBe("𝑎1");
    });

    it("handles small caps, fullwidth and combining styles", () => {
        expect(fancyText("Hi", "small-caps")).toBe("ʜɪ");
        expect(fancyText("A b!", "fullwidth")).toBe("Ａ\u3000ｂ！");
        expect(fancyText("a b", "strikethrough")).toBe("a\u0336 b\u0336");
        expect(fancyText("ab", "underline")).toBe("a\u0332b\u0332");
    });

    it("flips and reverses for upside-down", () => {
        expect(fancyText("hello!", "upside-down")).toBe("¡ollǝɥ");
        expect(fancyText("ab\ncd", "upside-down")).toBe("pɔ\nqɐ");
    });

    it("rejects empty, oversized and unknown input", () => {
        expect(() => fancyText("   ", "bold")).toThrow(/Enter some text/);
        expect(() => fancyText("a".repeat(FANCY_TEXT_MAX_LENGTH + 1), "bold")).toThrow(/2000/);
        expect(() => fancyText("a", "nope")).toThrow(/Unknown style/);
    });

    it("accepts text exactly at the limit", () => {
        expect([...fancyText("a".repeat(FANCY_TEXT_MAX_LENGTH), "monospace")]).toHaveLength(FANCY_TEXT_MAX_LENGTH);
    });
});

describe("generateFancyVariants", () => {
    it("returns one changed output per style", () => {
        const variants = generateFancyVariants("Text");
        expect(variants).toHaveLength(FANCY_STYLES.length);
        for (const v of variants) expect(v.output).not.toBe("Text");
    });

    it("throws on empty input", () => {
        expect(() => generateFancyVariants("")).toThrow();
    });
});
