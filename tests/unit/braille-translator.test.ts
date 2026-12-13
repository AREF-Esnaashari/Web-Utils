import { describe, expect, it } from "vitest";
import { brailleTranslator } from "@/lib/tools/text";

describe("Braille Translator", () => {
    it("translates lowercase text to braille", () => {
        expect(brailleTranslator("hello")).toBe("⠓⠑⠇⠇⠕");
        expect(brailleTranslator("abc")).toBe("⠁⠃⠉");
        expect(brailleTranslator("sos")).toBe("⠎⠕⠎");
    });

    it("translates mixed case text to braille (case-insensitive)", () => {
        expect(brailleTranslator("Hello")).toBe("⠓⠑⠇⠇⠕");
        expect(brailleTranslator("HELLO")).toBe("⠓⠑⠇⠇⠕");
        expect(brailleTranslator("Hello World")).toBe("⠓⠑⠇⠇⠕ ⠺⠕⠗⠇⠙");
    });

    it("handles spaces in input", () => {
        expect(brailleTranslator("a b c")).toBe("⠁ ⠃ ⠉");
        expect(brailleTranslator("hello world")).toBe("⠓⠑⠇⠇⠕ ⠺⠕⠗⠇⠙");
    });

    it("handles non-alphabetic characters (pass-through)", () => {
        expect(brailleTranslator("123")).toBe("123");
        expect(brailleTranslator("!@#")).toBe("!@#");
        expect(brailleTranslator("hello!")).toBe("⠓⠑⠇⠇⠕!");
        expect(brailleTranslator("hello123")).toBe("⠓⠑⠇⠇⠕123");
    });

    it("handles empty string", () => {
        expect(brailleTranslator("")).toBe("");
    });

    it("uses the lib/tools/text brailleTranslator function", () => {
        const result = brailleTranslator("sos");
        expect(result).toBe("⠎⠕⠎");
    });

    it("validates that input is a string", () => {
        expect(() => brailleTranslator(undefined as unknown as string)).not.toThrow();
        expect(() => brailleTranslator(null as unknown as string)).not.toThrow();
    });
});
