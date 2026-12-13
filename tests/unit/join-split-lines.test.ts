import { describe, expect, it } from "vitest";
import { joinSplitLines } from "@/lib/tools/text";

describe("join-split-lines", () => {
    it("joins lines with default separator when input has newlines", () => {
        const text = "line1\nline2\nline3";
        const result = joinSplitLines(text, {});
        expect(result).toBe("line1, line2, line3");
    });

    it("joins lines with custom separator when input has newlines", () => {
        const text = "alpha\nbeta\ngamma";
        const result = joinSplitLines(text, { a: " | " });
        expect(result).toBe("alpha | beta | gamma");
    });

    it("splits on default separator and joins with newlines when input has no newlines", () => {
        // Default separator is ", " (comma space). "a,b,c" has no space after commas,
        // so it stays as one token when split by ", ".
        const text = "a, b, c";
        const result = joinSplitLines(text, {});
        expect(result).toBe("a\nb\nc");
    });

    it("splits on custom separator and joins with newlines", () => {
        const text = "apple-orange-banana";
        const result = joinSplitLines(text, { a: "-" });
        expect(result).toBe("apple\norange\nbanana");
    });

    it("handles single line input", () => {
        const text = "hello";
        const result = joinSplitLines(text, {});
        expect(result).toBe("hello");
    });

    it("handles empty input", () => {
        const text = "";
        const result = joinSplitLines(text, {});
        expect(result).toBe("");
    });

    it("filters empty lines when joining", () => {
        const text = "line1\n\nline3";
        const result = joinSplitLines(text, {});
        expect(result).toBe("line1, line3");
    });

    it("handles separator with spaces", () => {
        const text = "a\nb\nc";
        const result = joinSplitLines(text, { a: " -- " });
        expect(result).toBe("a -- b -- c");
    });

    it("handles Windows-style line endings", () => {
        const text = "line1\r\nline2\r\nline3";
        const result = joinSplitLines(text, {});
        expect(result).toBe("line1, line2, line3");
    });

    it("handles mixed line endings", () => {
        const text = "line1\nline2\r\nline3";
        const result = joinSplitLines(text, {});
        expect(result).toBe("line1, line2, line3");
    });

    it("returns input when single line and no separator needed", () => {
        const text = "oneline";
        const result = joinSplitLines(text, {});
        expect(result).toBe("oneline");
    });
});