import { describe, expect, it } from "vitest";
import { generateBoldText } from "@/lib/bold-text";
import { runCatalogText } from "@/lib/catalog-text";

describe("generateBoldText", () => {
    it("converts letters and digits while preserving other characters", () => {
        expect(generateBoldText("Az 09! 😀")).toBe("𝐀𝐳 𝟎𝟗! 😀");
        expect(generateBoldText("Az 09", "sans")).toBe("𝗔𝘇 𝟬𝟵");
    });

    it("maps the full A–Z, a–z and 0–9 ranges", () => {
        expect(generateBoldText("Z")).toBe("𝐙");
        expect(generateBoldText("z9", "sans")).toBe("𝘇𝟵");
        expect(Array.from(generateBoldText("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"))).toHaveLength(62);
    });

    it("leaves accented letters, newlines and already-bold text unchanged", () => {
        expect(generateBoldText("é\nñ")).toBe("é\nñ");
        expect(generateBoldText("𝐀b")).toBe("𝐀𝐛");
    });

    it("rejects empty text and invalid styles", () => {
        expect(() => generateBoldText("  ")).toThrow(/Enter text/);
        expect(() => generateBoldText("a", "other" as never)).toThrow(/valid bold style/);
    });
});

describe("bold-text-generator catalog runner", () => {
    it("uses the shared converter and honours the style field", () => {
        expect(runCatalogText("bold-text-generator", "Hi 1")).toBe("𝐇𝐢 𝟏");
        expect(runCatalogText("bold-text-generator", "Hi 1", { style: "sans" })).toBe("𝗛𝗶 𝟭");
    });
});
