import { describe, expect, it } from "vitest";
import { runCatalogTool } from "@/lib/catalog/ops";
import {
    BUBBLE_TEXT_MAX_LENGTH,
    DEFAULT_BUBBLE_TEXT_STYLE,
    bubbleText,
} from "@/lib/bubble-text";
import { bubbleTextGenerator } from "@/lib/tools/text";

describe("bubble text", () => {
    it("defaults to outlined letters and digits", () => {
        expect(DEFAULT_BUBBLE_TEXT_STYLE).toBe("outline");
        expect(bubbleText("Hello, World! 123")).toBe("Ⓗⓔⓛⓛⓞ, Ⓦⓞⓡⓛⓓ! ①②③");
    });

    it("keeps unsupported characters, newlines and emoji", () => {
        expect(bubbleText("a é\n🙂 b")).toBe("ⓐ é\n🙂 ⓑ");
    });

    it("renders filled bubbles with capital letters", () => {
        expect(bubbleText("Ab 30", { style: "filled" })).toBe("🅐🅑 ❸⓿");
    });

    it("renders squared bubbles and leaves digits alone", () => {
        expect(bubbleText("ab 3", { style: "Squared" })).toBe("🄰🄱 3");
    });

    it("rejects empty or whitespace-only input", () => {
        expect(() => bubbleText("")).toThrow(/Enter some text/);
        expect(() => bubbleText("   \n")).toThrow(/Enter some text/);
    });

    it("rejects unknown styles", () => {
        expect(() => bubbleText("hi", { style: "sparkles" })).toThrow(/outline, filled, squared/);
    });

    it("accepts the maximum length and rejects one more", () => {
        const longest = bubbleText("a".repeat(BUBBLE_TEXT_MAX_LENGTH));
        expect([...longest].length).toBe(BUBBLE_TEXT_MAX_LENGTH);
        expect(() => bubbleText("a".repeat(BUBBLE_TEXT_MAX_LENGTH + 1))).toThrow(/10000 characters/);
    });

    it("wires the style through the tool and catalog runners", async () => {
        expect(bubbleTextGenerator("ab", { style: "filled" })).toBe("🅐🅑");
        const result = await runCatalogTool("bubble-text-generator", {
            files: [],
            text: "ab",
            fields: { style: "squared" },
        });
        expect(result.text).toBe("🄰🄱");
    });
});
