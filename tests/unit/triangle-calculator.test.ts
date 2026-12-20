import { triangleCalculator } from "@/lib/tools/calc";
import { describe, expect, it } from "vitest";

describe("triangleCalculator", () => {
    it("calculates area of a valid triangle with sides 3, 4, 5", () => {
        expect(triangleCalculator({ a: "3", b: "4", c: "5" })).toBe("Area 6.0000");
    });

    it("calculates area of an equilateral triangle with sides 5, 5, 5", () => {
        expect(triangleCalculator({ a: "5", b: "5", c: "5" })).toBe("Area 10.8253");
    });

    it("calculates area of a right triangle with sides 6, 8, 10", () => {
        expect(triangleCalculator({ a: "6", b: "8", c: "10" })).toBe("Area 24.0000");
    });

    it("calculates area of isosceles triangles", () => {
        expect(triangleCalculator({ a: "5", b: "5", c: "6" })).toBe("Area 12.0000");
        expect(triangleCalculator({ a: "7", b: "7", c: "10" })).toBe("Area 24.4949");
    });

    it("returns error for empty, whitespace, non-numeric, or non-finite sides", () => {
        expect(triangleCalculator({ a: "", b: "4", c: "5" })).toBe("Error: All sides must be valid numbers.");
        expect(triangleCalculator({ a: "   ", b: "4", c: "5" })).toBe("Error: All sides must be valid numbers.");
        expect(triangleCalculator({ a: "abc", b: "4", c: "5" })).toBe("Error: All sides must be valid numbers.");
        expect(triangleCalculator({ a: "3", b: "xyz", c: "5" })).toBe("Error: All sides must be valid numbers.");
        expect(triangleCalculator({ a: "3", b: "4", c: "Infinity" })).toBe("Error: All sides must be valid numbers.");
    });

    it("returns error for zero or negative sides", () => {
        expect(triangleCalculator({ a: "-3", b: "4", c: "5" })).toBe("Error: Sides must be positive numbers.");
        expect(triangleCalculator({ a: "3", b: "-4", c: "5" })).toBe("Error: Sides must be positive numbers.");
        expect(triangleCalculator({ a: "3", b: "4", c: "-5" })).toBe("Error: Sides must be positive numbers.");
        expect(triangleCalculator({ a: "0", b: "4", c: "5" })).toBe("Error: Sides must be positive numbers.");
        expect(triangleCalculator({ a: "3", b: "0", c: "5" })).toBe("Error: Sides must be positive numbers.");
        expect(triangleCalculator({ a: "3", b: "4", c: "0" })).toBe("Error: Sides must be positive numbers.");
    });

    it("returns error for triangle inequality violations", () => {
        const expected = "Error: Invalid triangle sides. The sum of any two sides must be greater than the third side.";
        expect(triangleCalculator({ a: "1", b: "2", c: "3" })).toBe(expected);
        expect(triangleCalculator({ a: "2", b: "3", c: "6" })).toBe(expected);
        expect(triangleCalculator({ a: "5", b: "5", c: "11" })).toBe(expected);
    });
});
