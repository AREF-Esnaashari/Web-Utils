import { describe, expect, it } from "vitest";
import { timeCalculator } from "@/lib/tools/calc";

describe("time calculator", () => {
    it("calculates compound growth with default years", () => {
        expect(timeCalculator({ a: "100", b: "10", c: "1" })).toBe("110.00");
    });

    it("calculates compound growth over multiple years", () => {
        expect(timeCalculator({ a: "100", b: "10", c: "2" })).toBe("121.00");
    });

    it("calculates compound growth with decimal years", () => {
        expect(timeCalculator({ a: "1000", b: "5", c: "0.5" })).toBe("1024.71");
    });

    it("throws error when value is missing", () => {
        expect(() => timeCalculator({ b: "10", c: "1" })).toThrow("Enter numbers to calculate.");
    });

    it("throws error when rate is missing", () => {
        expect(() => timeCalculator({ a: "100", c: "1" })).toThrow("Enter numbers to calculate.");
    });

    it("throws error when years is missing", () => {
        expect(() => timeCalculator({ a: "100", b: "10" })).toThrow("Enter numbers to calculate.");
    });

    it("handles zero value", () => {
        expect(timeCalculator({ a: "0", b: "5", c: "10" })).toBe("0.00");
    });

    it("handles zero rate", () => {
        expect(timeCalculator({ a: "100", b: "0", c: "5" })).toBe("100.00");
    });

    it("handles large values", () => {
        expect(timeCalculator({ a: "10000", b: "20", c: "10" })).toBe("61917.36");
    });

    it("handles boundary: very small rate", () => {
        expect(timeCalculator({ a: "100", b: "0.1", c: "1" })).toBe("100.10");
    });
});
