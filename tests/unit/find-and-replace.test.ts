import { describe, expect, it } from "vitest";
import { countMatches, findAndReplace } from "@/lib/find-and-replace";
import { findAndReplace as findAndReplaceFields } from "@/lib/tools/text";

describe("find-and-replace", () => {
    it("replaces all occurrences case-sensitively", () => {
        const result = findAndReplace("hello world hello", "hello", "hi");
        expect(result.text).toBe("hi world hi");
        expect(result.count).toBe(2);
        expect(result.error).toBeUndefined();
    });

    it("replaces with case-insensitive matching", () => {
        const result = findAndReplace("Hello world hello", "hello", "hi", { caseSensitive: false });
        expect(result.text).toBe("hi world hi");
        expect(result.count).toBe(2);
    });

    it("replaces only first occurrence when replaceAll is false", () => {
        const result = findAndReplace("hello world hello", "hello", "hi", { replaceAll: false });
        expect(result.text).toBe("hi world hello");
        expect(result.count).toBe(1);
    });

    it("returns error when find string is empty", () => {
        const result = findAndReplace("hello world", "", "hi");
        expect(result.error).toBe("Find string cannot be empty");
        expect(result.text).toBe("hello world");
        expect(result.count).toBe(0);
    });

    it("returns original text when find not found", () => {
        const result = findAndReplace("hello world", "goodbye", "hi");
        expect(result.text).toBe("hello world");
        expect(result.count).toBe(0);
        expect(result.error).toBeUndefined();
    });

    it("matches special characters literally in plain mode", () => {
        const result = findAndReplace("a+b c+d (x) $5", "a+b", "X");
        expect(result.text).toBe("X c+d (x) $5");
        expect(result.count).toBe(1);
        expect(findAndReplace("(x)", "(x)", "y").text).toBe("y");
    });

    it("keeps backslashes literal in plain mode", () => {
        expect(findAndReplace("a+b a\\+b", "a\\+b", "X").text).toBe("a+b X");
        expect(findAndReplace("C:\\temp", "\\", "/").text).toBe("C:/temp");
    });

    it("inserts the replacement literally in plain mode", () => {
        expect(findAndReplace("cost", "cost", "$& $1 $$").text).toBe("$& $1 $$");
    });

    it("supports regular expressions with group references", () => {
        const result = findAndReplace("2026-03-04", "(\\d{4})-(\\d{2})-(\\d{2})", "$3/$2/$1", { useRegex: true });
        expect(result.text).toBe("04/03/2026");
        expect(findAndReplace("John Smith", "(?<first>\\w+) (?<last>\\w+)", "$<last>, $<first>", { useRegex: true }).text).toBe("Smith, John");
        expect(findAndReplace("a+b", "a\\+b", "X", { useRegex: true }).text).toBe("X");
        expect(findAndReplace("5 USD", "\\d+", "$$$&", { useRegex: true }).text).toBe("$5 USD");
    });

    it("reports invalid regular expressions", () => {
        const result = findAndReplace("text", "(unclosed", "x", { useRegex: true });
        expect(result.error).toMatch(/^Invalid regular expression/);
        expect(result.text).toBe("text");
    });

    it("matches whole words only when asked, including non-ASCII letters", () => {
        expect(findAndReplace("cat catalog cat_s cat.", "cat", "dog", { wholeWord: true }).text).toBe("dog catalog cat_s dog.");
        expect(findAndReplace("café cafés", "café", "tea", { wholeWord: true }).text).toBe("tea cafés");
    });

    it("counts matches without replacing", () => {
        expect(countMatches("a a A", "a", { caseSensitive: false })).toBe(3);
        expect(countMatches("x", "[", { useRegex: true })).toMatch(/Invalid/);
    });

    it("throws from the text API instead of returning unchanged text", () => {
        expect(() => findAndReplaceFields("hello", {})).toThrow("Find string cannot be empty");
        expect(findAndReplaceFields("Hello hello", { a: "hello", b: "hi", caseSensitive: "false", replaceAll: "false" })).toBe("hi hello");
        expect(findAndReplaceFields("a1b22", { find: "\\d+", replace: "#", regex: "true" })).toBe("a#b#");
    });

    it("handles empty text", () => {
        const result = findAndReplace("", "hello", "hi");
        expect(result.text).toBe("");
        expect(result.count).toBe(0);
        expect(result.error).toBeUndefined();
    });

    it("handles single character find and replace", () => {
        const result = findAndReplace("aaaa", "a", "b");
        expect(result.text).toBe("bbbb");
        expect(result.count).toBe(4);
    });

    it("handles no match with replaceAll false", () => {
        const result = findAndReplace("hello world", "xyz", "hi", { replaceAll: false });
        expect(result.text).toBe("hello world");
        expect(result.count).toBe(0);
    });
});