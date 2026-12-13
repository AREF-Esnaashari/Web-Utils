import { describe, expect, it } from "vitest";
import { findAndReplace } from "@/lib/find-and-replace";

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

    it("handles special regex characters in find string", () => {
        const result = findAndReplace("a+b c+d", "a\\+b", "X");
        expect(result.text).toBe("X c+d");
        expect(result.count).toBe(1);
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