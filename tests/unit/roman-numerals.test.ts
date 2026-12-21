import { describe, expect, it } from "vitest";
import { convertRoman, fromRoman, ROMAN_MAX, ROMAN_MIN, toRoman } from "@/lib/roman-numerals";

describe("toRoman", () => {
    it.each([
        [1, "I"], [4, "IV"], [9, "IX"], [14, "XIV"], [40, "XL"], [90, "XC"], [400, "CD"], [900, "CM"],
        [1994, "MCMXCIV"], [2024, "MMXXIV"], [3888, "MMMDCCCLXXXVIII"], [3999, "MMMCMXCIX"],
    ])("%i → %s", (value, numeral) => {
        expect(toRoman(value)).toBe(numeral);
    });

    it("rejects numbers outside 1 to 3999 and non-integers", () => {
        expect(() => toRoman(0)).toThrow(/1 to 3999/);
        expect(() => toRoman(4000)).toThrow(/1 to 3999/);
        expect(() => toRoman(-5)).toThrow(/1 to 3999/);
        expect(() => toRoman(2.5)).toThrow(/whole number/);
        expect(() => toRoman(Number.NaN)).toThrow(/whole number/);
    });
});

describe("fromRoman", () => {
    it("reads canonical numerals, ignoring case and spaces", () => {
        expect(fromRoman("MCMXCIV")).toBe(1994);
        expect(fromRoman("  mmxxiv ")).toBe(2024);
        expect(fromRoman("MMMCMXCIX")).toBe(3999);
        expect(fromRoman("i")).toBe(1);
    });

    it("rejects non-canonical forms and suggests the right one", () => {
        expect(() => fromRoman("IIII")).toThrow(/not a valid Roman numeral\. For 4, write IV\./);
        expect(() => fromRoman("VV")).toThrow(/not a valid/);
        expect(() => fromRoman("IC")).toThrow(/not a valid/);
        expect(() => fromRoman("MMMM")).toThrow(/not a valid/);
        expect(() => fromRoman("XM")).toThrow(/not a valid/);
    });

    it("rejects letters that are not Roman numerals, and empty input", () => {
        expect(() => fromRoman("XIZ")).toThrow(/"Z" is not a Roman numeral letter/);
        expect(() => fromRoman("   ")).toThrow(/Enter a Roman numeral/);
    });

    it("round-trips every value from 1 to 3999", () => {
        for (let value = ROMAN_MIN; value <= ROMAN_MAX; value += 1) {
            expect(fromRoman(toRoman(value))).toBe(value);
        }
    });
});

describe("convertRoman", () => {
    it("detects the direction from the input", () => {
        expect(convertRoman("2024")).toEqual({ direction: "to-roman", input: 2024, output: "MMXXIV" });
        expect(convertRoman("xlii")).toEqual({ direction: "from-roman", input: "XLII", output: 42 });
    });

    it("explains empty and out-of-range input", () => {
        expect(() => convertRoman("")).toThrow(/1 to 3999 or a Roman numeral/);
        expect(() => convertRoman("5000")).toThrow(/1 to 3999/);
        expect(() => convertRoman("12.5")).toThrow(/whole number/);
    });
});
