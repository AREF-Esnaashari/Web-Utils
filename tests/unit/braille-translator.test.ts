import { describe, expect, it } from "vitest";
import { brailleToText, textToBraille } from "@/lib/braille";
import { brailleTranslator } from "@/lib/tools/text";

describe("Braille Translator", () => {
    it("translates lowercase text to braille", () => {
        expect(brailleTranslator("hello")).toBe("⠓⠑⠇⠇⠕");
        expect(brailleTranslator("abc")).toBe("⠁⠃⠉");
        expect(brailleTranslator("sos")).toBe("⠎⠕⠎");
    });

    it("marks capital letters and all-capitals words", () => {
        expect(brailleTranslator("Hello")).toBe("⠠⠓⠑⠇⠇⠕");
        expect(brailleTranslator("HELLO")).toBe("⠠⠠⠓⠑⠇⠇⠕");
        expect(brailleTranslator("Hello World")).toBe("⠠⠓⠑⠇⠇⠕ ⠠⠺⠕⠗⠇⠙");
        expect(brailleTranslator("I")).toBe("⠠⠊");
    });

    it("keeps spaces and line breaks", () => {
        expect(brailleTranslator("a b c")).toBe("⠁ ⠃ ⠉");
        expect(brailleTranslator("a\nb")).toBe("⠁\n⠃");
    });

    it("writes numbers with the numeric indicator", () => {
        expect(brailleTranslator("123")).toBe("⠼⠁⠃⠉");
        expect(brailleTranslator("room 12")).toBe("⠗⠕⠕⠍ ⠼⠁⠃");
        expect(brailleTranslator("3.5")).toBe("⠼⠉⠲⠑");
        expect(brailleTranslator("1,000")).toBe("⠼⠁⠂⠚⠚⠚");
        expect(brailleTranslator("2b")).toBe("⠼⠃⠰⠃");
        expect(brailleTranslator("2x")).toBe("⠼⠃⠭");
    });

    it("translates punctuation", () => {
        expect(brailleTranslator("hello!")).toBe("⠓⠑⠇⠇⠕⠖");
        expect(brailleTranslator("yes, no.")).toBe("⠽⠑⠎⠂ ⠝⠕⠲");
        expect(brailleTranslator("why?")).toBe("⠺⠓⠽⠦");
        expect(brailleTranslator("(a)")).toBe("⠐⠣⠁⠐⠜");
        expect(brailleTranslator("it's")).toBe("⠊⠞⠄⠎");
    });

    it("reports characters it cannot translate", () => {
        const result = textToBraille("a~b");
        expect(result.text).toBe("⠁~⠃");
        expect(result.unsupported).toEqual(["~"]);
    });

    it("handles empty and missing input", () => {
        expect(brailleTranslator("")).toBe("");
        expect(() => brailleTranslator(undefined as unknown as string)).not.toThrow();
        expect(() => brailleTranslator(null as unknown as string)).not.toThrow();
    });

    it("translates braille back to text", () => {
        expect(brailleToText("⠠⠓⠑⠇⠇⠕ ⠠⠠⠺⠕⠗⠇⠙⠖").text).toBe("Hello WORLD!");
        expect(brailleToText("⠗⠕⠕⠍ ⠼⠁⠃⠲⠑").text).toBe("room 12.5");
        expect(brailleToText("⠼⠃⠰⠃").text).toBe("2b");
        expect(brailleTranslator("⠽⠑⠎⠂ ⠝⠕⠲", { direction: "to-text" })).toBe("yes, no.");
    });

    it("round-trips mixed text", () => {
        const samples = ["Room 101, Floor 2.", "The QUICK brown fox (aged 7) jumps!", "it's 3/4 done - ok?", "Email: me@example.com"];
        for (const sample of samples) {
            expect(brailleToText(textToBraille(sample).text).text).toBe(sample);
        }
    });

    it("reports unknown braille cells", () => {
        expect(brailleToText("⠁⠿").unsupported).toEqual(["⠿"]);
    });
});
