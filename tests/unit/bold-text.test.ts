import { describe, expect, it } from "vitest";
import { generateBoldText } from "@/lib/bold-text";

describe("generateBoldText", () => {
    it("converts letters and digits while preserving other characters", () => {
        expect(generateBoldText("Az 09! 😀")).toBe("𝐀𝐳 𝟎𝟗! 😀");
        expect(generateBoldText("Az 09", "sans")).toBe("𝗔𝘇 𝟬𝟵");
    });
    it("rejects empty text and invalid styles", () => {
        expect(() => generateBoldText("  ")).toThrow();
        expect(() => generateBoldText("a", "other" as never)).toThrow();
    });
});
