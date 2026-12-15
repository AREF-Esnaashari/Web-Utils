import { describe, expect, it } from "vitest";
import { isThinCatalogPath } from "@/lib/catalog";
import { catalogSpec } from "@/lib/catalog-kind";
import { runCatalogTool } from "@/lib/catalog-ops";
import {
    CURSIVE_STYLES,
    generateAllCursiveStyles,
    generateCursiveText,
    parseCursiveOptionsFromFields,
    validateCursiveTextOptions,
} from "@/lib/cursive-text";
import { cursiveTextGenerator } from "@/lib/tools/text";

describe("cursive text generator", () => {
    it("has expected catalog spec and is not treated as thin content", () => {
        const spec = catalogSpec("cursive-text-generator");
        expect(spec.ui).toBe("text");
        expect(spec.op).toBe("text");
        expect(isThinCatalogPath("/cursive-text-generator")).toBe(false);
    });

    it("maps script letters accurately including all Unicode BMP exceptions", () => {
        const upperExceptions = generateCursiveText("BEFHILMR").text;
        expect(upperExceptions).toBe("ℬℰℱℋℐℒℳℛ");

        const lowerExceptions = generateCursiveText("ego").text;
        expect(lowerExceptions).toBe("ℯℊℴ");

        const sample = generateCursiveText("Hello, Az!").text;
        expect(sample).toBe("ℋℯ𝓁𝓁ℴ, 𝒜𝓏!");
    });

    it("supports bold-script, italic-serif, bold-italic, fraktur, and bold-fraktur styles", () => {
        expect(generateCursiveText("Abc", { style: "bold-script" }).text).toBe("𝓐𝓫𝓬");
        expect(generateCursiveText("Ahz", { style: "italic-serif" }).text).toBe("𝐴ℎ𝑧");
        expect(generateCursiveText("Abc", { style: "bold-italic" }).text).toBe("𝑨𝒃𝒄");
        expect(generateCursiveText("CHIRZ a", { style: "fraktur" }).text).toBe("ℭℌℑℜℨ 𝔞");
        expect(generateCursiveText("Abc", { style: "bold-fraktur" }).text).toBe("𝕬𝖇𝖈");
    });

    it("supports bold digits, case modes, and preserves emoji and punctuation", () => {
        const keptDigits = generateCursiveText("Hi 2026! ✨");
        expect(keptDigits.text).toBe("ℋ𝒾 2026! ✨");
        expect(keptDigits.convertedCount).toBe(2);
        expect(keptDigits.unchangedCount).toBe(8);

        const boldDigits = generateCursiveText("Hi 2026!", { digits: "bold" });
        expect(boldDigits.text).toBe("ℋ𝒾 𝟮𝟬𝟮𝟲!");
        expect(boldDigits.convertedCount).toBe(6);

        expect(generateCursiveText("hello WORLD", { caseMode: "title" }).text).toBe("ℋℯ𝓁𝓁ℴ 𝒲ℴ𝓇𝓁𝒹");
        expect(generateCursiveText("Hello World", { caseMode: "lower" }).text).toBe("𝒽ℯ𝓁𝓁ℴ 𝓌ℴ𝓇𝓁𝒹");
        expect(generateCursiveText("Hello", { caseMode: "upper" }).text).toBe("ℋℰℒℒ𝒪");
    });

    it("generates previews for all six cursive styles", () => {
        const all = generateAllCursiveStyles("Wave 42", { digits: "bold" });
        expect(all).toHaveLength(CURSIVE_STYLES.length);
        expect(all.map((item) => item.id)).toEqual([
            "script",
            "bold-script",
            "italic-serif",
            "bold-italic",
            "fraktur",
            "bold-fraktur",
        ]);
        expect(all[0].text).toBe("𝒲𝒶𝓋ℯ 𝟰𝟮");
        expect(all[1].text).toBe("𝓦𝓪𝓿𝓮 𝟰𝟮");
    });

    it("validates options and rejects empty or invalid inputs", () => {
        expect(() => generateCursiveText("")).toThrow("Enter some text to convert to cursive.");
        expect(() => generateCursiveText("   \n\t  ")).toThrow("Enter some text to convert to cursive.");
        expect(() => generateCursiveText(null as unknown as string)).toThrow("The input must be text.");
        expect(() => validateCursiveTextOptions({ style: "comic" as "script" })).toThrow("Unknown cursive style");
        expect(() => validateCursiveTextOptions({ digits: "fancy" as "keep" })).toThrow('"digits" must be one of');
        expect(() => validateCursiveTextOptions({ caseMode: "sponge" as "preserve" })).toThrow('"caseMode" must be one of');
    });

    it("integrates with lib/tools/text.ts and runCatalogTool", async () => {
        expect(cursiveTextGenerator("Cursive", { style: "bold-script" })).toBe("𝓒𝓾𝓻𝓼𝓲𝓿𝓮");
        const parsed = parseCursiveOptionsFromFields({ style: "fraktur", digits: "bold", caseMode: "lower" });
        expect(parsed).toEqual({ style: "fraktur", digits: "bold", caseMode: "lower" });

        const catalogResult = await runCatalogTool("cursive-text-generator", {
            files: [],
            text: "Hello",
            fields: { style: "script" },
        });
        expect(catalogResult.text).toBe("ℋℯ𝓁𝓁ℴ");
    });
});
