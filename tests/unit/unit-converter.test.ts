import { describe, expect, it } from "vitest";
import { unitConverter } from "@/lib/tools/calc";

describe("unitConverter", () => {
    it("converts valid value with factor", () => {
        expect(unitConverter({ a: "100", b: "0.621371" })).toBe("100 → 62.1371");
    });

    it("converts with integer factor", () => {
        expect(unitConverter({ a: "50", b: "2" })).toBe("50 → 100");
    });

    it("converts with decimal value", () => {
        expect(unitConverter({ a: "25.5", b: "0.5" })).toBe("25.5 → 12.75");
    });

    it("reports error for missing value a", () => {
        expect(() => unitConverter({ b: "2" })).toThrow("Enter numbers to calculate.");
    });

    it("reports error for missing value b", () => {
        expect(() => unitConverter({ a: "100" })).toThrow("Enter numbers to calculate.");
    });

    it("reports error for non-numeric value a", () => {
        expect(() => unitConverter({ a: "abc", b: "2" })).toThrow("Enter valid numbers.");
    });

    it("reports error for non-numeric value b", () => {
        expect(() => unitConverter({ a: "100", b: "xyz" })).toThrow("Enter valid numbers.");
    });

    it("handles zero factor", () => {
        expect(unitConverter({ a: "100", b: "0" })).toBe("100 → 0");
    });

    it("handles negative value", () => {
        expect(unitConverter({ a: "-10", b: "3" })).toBe("-10 → -30");
    });

    it("handles negative factor", () => {
        expect(unitConverter({ a: "10", b: "-3" })).toBe("10 → -30");
    });

    it("handles large numbers", () => {
        expect(unitConverter({ a: "1000000", b: "0.000001" })).toBe("1000000 → 1");
    });
});
