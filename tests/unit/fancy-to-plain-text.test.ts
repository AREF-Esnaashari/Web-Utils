import { describe, expect, it } from "vitest";
import { fancyToPlainText } from "@/lib/fancy-to-plain-text";
describe("fancyToPlainText", () => {
    it("normalizes mathematical bold, script and full-width letters", () => {
        expect(fancyToPlainText("𝐇𝐢 𝒜 Ｂ")).toBe("Hi A B");
        expect(fancyToPlainText("x̶", true)).toBe("x");
        expect(fancyToPlainText("😀 café")).toBe("😀 café");
    });
    it("rejects blank input", () => expect(() => fancyToPlainText(" ")).toThrow());
});
