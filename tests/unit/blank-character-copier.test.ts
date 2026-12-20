import { describe, expect, it } from "vitest";
import { BLANK_CHARACTERS, generateBlankText } from "@/lib/blank-character-copier";

describe("generateBlankText", () => {
    it("repeats the requested blank character and clamps bounds", () => {
        expect(generateBlankText("hangul-filler", 3)).toBe("\u3164\u3164\u3164");
        expect(generateBlankText("zero-width-space", 2)).toBe("\u200B\u200B");
        expect(generateBlankText("braille-blank", 0)).toBe("\u2800");
        expect(generateBlankText("hangul-filler", 9999).length).toBe(500);
    });

    it("falls back to first character for unknown id", () => {
        expect(generateBlankText("unknown", 1)).toBe(BLANK_CHARACTERS[0].char);
    });
});
