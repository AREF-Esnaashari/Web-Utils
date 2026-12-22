import { describe, expect, it } from "vitest";
import {
    addLineNumbers,
    addPrefixSuffix,
    removeDuplicateLines,
    removeEmptyLines,
    removeExtraSpaces,
    reverseLines,
    seededRandom,
    shuffleLines,
    sortLines,
    splitLines,
    trimWhitespace,
} from "@/lib/line-tools";

describe("splitLines", () => {
    it("handles empty input and mixed line endings", () => {
        expect(splitLines("")).toEqual([]);
        expect(splitLines("a\r\nb\rc\nd")).toEqual(["a", "b", "c", "d"]);
    });
});

describe("sortLines", () => {
    it("sorts alphabetically, case-insensitive by default", () => {
        expect(sortLines("banana\nApple\ncherry")).toBe("Apple\nbanana\ncherry");
        expect(sortLines("banana\nApple\ncherry", { descending: true })).toBe("cherry\nbanana\nApple");
    });
    it("supports natural, numeric and length modes", () => {
        expect(sortLines("item10\nitem2\nitem1", { mode: "natural" })).toBe("item1\nitem2\nitem10");
        expect(sortLines("10 a\n2 b\n-1 c\nfoo", { mode: "numeric" })).toBe("-1 c\n2 b\n10 a\nfoo");
        expect(sortLines("10 a\n2 b\nfoo", { mode: "numeric", descending: true })).toBe("10 a\n2 b\nfoo");
        expect(sortLines("ccc\na\nbb", { mode: "length" })).toBe("a\nbb\nccc");
    });
    it("can drop empty lines and handles empty input", () => {
        expect(sortLines("b\n\na", { ignoreEmpty: true })).toBe("a\nb");
        expect(sortLines("")).toBe("");
    });
});

describe("shuffleLines", () => {
    it("keeps every line and is reproducible with a seed", () => {
        const input = "a\nb\nc\nd\ne";
        const out = shuffleLines(input, { random: seededRandom(42) });
        expect(out.split("\n").sort()).toEqual(input.split("\n"));
        expect(shuffleLines(input, { random: seededRandom(42) })).toBe(out);
    });
    it("drops empty lines when asked", () => {
        expect(shuffleLines("a\n\n", { ignoreEmpty: true })).toBe("a");
        expect(shuffleLines("")).toBe("");
    });
});

describe("reverseLines", () => {
    it("reverses order and optionally characters", () => {
        expect(reverseLines("1\n2\n3")).toBe("3\n2\n1");
        expect(reverseLines("ab\ncd😀", { reverseCharacters: true })).toBe("😀dc\nba");
        expect(reverseLines("")).toBe("");
    });
});

describe("removeDuplicateLines", () => {
    it("keeps the first copy by default", () => {
        expect(removeDuplicateLines("a\nb\na\n b ")).toEqual({ text: "a\nb", removed: 2 });
    });
    it("respects case, trim and keep options", () => {
        expect(removeDuplicateLines("A\na", { caseSensitive: false }).text).toBe("A");
        expect(removeDuplicateLines("A\na").text).toBe("A\na");
        expect(removeDuplicateLines("a\n a", { trim: false }).text).toBe("a\n a");
        expect(removeDuplicateLines("x\ny\nx", { keep: "last" }).text).toBe("y\nx");
        expect(removeDuplicateLines("a\n\nb\n\n", { keepEmpty: true }).text).toBe("a\n\nb\n\n");
        expect(removeDuplicateLines("")).toEqual({ text: "", removed: 0 });
    });
});

describe("removeEmptyLines", () => {
    it("removes blank and whitespace-only lines", () => {
        expect(removeEmptyLines("a\n\n  \nb")).toEqual({ text: "a\nb", removed: 2 });
        expect(removeEmptyLines("a\n  \nb", { whitespaceOnly: false }).text).toBe("a\n  \nb");
    });
    it("collapses runs of blank lines", () => {
        expect(removeEmptyLines("\n\na\n\n\n\nb\n\n", { collapse: true }).text).toBe("a\n\nb");
    });
});

describe("trimWhitespace", () => {
    it("trims per line in the chosen direction", () => {
        expect(trimWhitespace("  a  \n\tb\t")).toBe("a\nb");
        expect(trimWhitespace("  a  ", { mode: "start" })).toBe("a  ");
        expect(trimWhitespace("  a  ", { mode: "end" })).toBe("  a");
        expect(trimWhitespace("\n\n a \n\n", { trimDocument: true })).toBe("a");
    });
});

describe("removeExtraSpaces", () => {
    it("collapses spaces and keeps line breaks", () => {
        expect(removeExtraSpaces("a   b\n  c\t\td  ")).toBe("a b\nc d");
        expect(removeExtraSpaces("a\t\tb", { tabs: false })).toBe("a\t\tb");
        expect(removeExtraSpaces(" a  b ", { trimLines: false })).toBe(" a b ");
        expect(removeExtraSpaces("hi , there !", { spaceAfterPunctuation: true })).toBe("hi, there!");
    });
});

describe("addLineNumbers", () => {
    it("numbers lines with start, step, separator and padding", () => {
        expect(addLineNumbers("a\nb")).toBe("1. a\n2. b");
        expect(addLineNumbers("a\nb\nc", { start: 9, step: 1, pad: true, separator: ") " })).toBe(" 9) a\n10) b\n11) c");
        expect(addLineNumbers("a\n\nb", { skipEmpty: true })).toBe("1. a\n\n2. b");
        expect(addLineNumbers("a\nb", { start: 0, step: 10, separator: "\t" })).toBe("0\ta\n10\tb");
        expect(addLineNumbers("")).toBe("");
    });
    it("rejects non-numeric start", () => {
        expect(() => addLineNumbers("a", { start: Number.NaN })).toThrow(/numbers/);
    });
});

describe("addPrefixSuffix", () => {
    it("wraps each line and can skip empty lines", () => {
        expect(addPrefixSuffix("a\nb", { prefix: "'", suffix: "'," })).toBe("'a',\n'b',");
        expect(addPrefixSuffix("a\n\nb", { prefix: "- ", skipEmpty: true })).toBe("- a\n\n- b");
        expect(addPrefixSuffix("a")).toBe("a");
    });
});
