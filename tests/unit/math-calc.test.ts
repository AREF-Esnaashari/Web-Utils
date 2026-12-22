import { describe, expect, it } from "vitest";
import {
    calculateCircle,
    calculateFactorial,
    calculateGcdLcm,
    calculateLogarithm,
    calculateModulo,
    calculatePercentageChange,
    calculatePermutationCombination,
    calculateQuadratic,
    factorial,
    gcd,
    nCr,
    nPr,
    solveQuadratic,
} from "@/lib/math-calc";
import type { CalcResult } from "@/lib/finance-calc";

const rows = (r: CalcResult) => {
    if (!r.ok) throw new Error(r.error);
    return Object.fromEntries(r.rows.map((x) => [x.label, x.value]));
};

describe("math calculators", () => {
    it("percentage change", () => {
        expect(rows(calculatePercentageChange({ from: "80", to: "100" })).Increase).toBe("25%");
        expect(rows(calculatePercentageChange({ from: "100", to: "80" })).Decrease).toBe("20%");
        expect(calculatePercentageChange({ from: "0", to: "5" }).ok).toBe(false);
    });
    it("circle", () => {
        expect(rows(calculateCircle({ known: "diameter", value: "10" })).Radius).toBe("5");
        expect(rows(calculateCircle({ known: "radius", value: "1" })).Area).toBe("3.141593");
        expect(calculateCircle({ known: "radius", value: "-1" }).ok).toBe(false);
    });
    it("gcd and lcm", () => {
        expect(gcd(BigInt(12), BigInt(18))).toBe(BigInt(6));
        const r = rows(calculateGcdLcm({ numbers: "12, 18, 30" }));
        expect(r["GCD (HCF)"]).toBe("6");
        expect(r.LCM).toBe("180");
        expect(calculateGcdLcm({ numbers: "12" }).ok).toBe(false);
        expect(calculateGcdLcm({ numbers: "12 1.5" }).ok).toBe(false);
    });
    it("factorial", () => {
        expect(factorial(0)).toBe(BigInt(1));
        expect(factorial(20)).toBe(BigInt("2432902008176640000"));
        expect(rows(calculateFactorial({ n: "10" }))["Trailing zeros"]).toBe("2");
        expect(calculateFactorial({ n: "-1" }).ok).toBe(false);
        expect(calculateFactorial({ n: "5001" }).ok).toBe(false);
    });
    it("modulo conventions", () => {
        const r = rows(calculateModulo({ a: "-17", n: "5" }));
        expect(r["a mod n (floored, like Python)"]).toBe("3");
        expect(r["Remainder (truncated, like JavaScript %)"]).toBe("-2");
        expect(r["Euclidean (always ≥ 0)"]).toBe("3");
        expect(calculateModulo({ a: "5", n: "0" }).ok).toBe(false);
    });
    it("logarithm", () => {
        expect(rows(calculateLogarithm({ x: "1000", base: "10" }))["log base 10"]).toBe("3");
        expect(calculateLogarithm({ x: "0", base: "10" }).ok).toBe(false);
        expect(calculateLogarithm({ x: "5", base: "1" }).ok).toBe(false);
    });
    it("quadratic", () => {
        expect(solveQuadratic(1, -3, 2).roots).toEqual(["2", "1"]);
        expect(solveQuadratic(1, 2, 1).roots).toEqual(["-1"]);
        expect(solveQuadratic(1, 0, 1).real).toBe(false);
        expect(calculateQuadratic({ a: "0", b: "1", c: "1" }).ok).toBe(false);
    });
    it("permutations and combinations", () => {
        expect(nPr(BigInt(10), BigInt(3))).toBe(BigInt(720));
        expect(nCr(BigInt(10), BigInt(3))).toBe(BigInt(120));
        expect(nCr(BigInt(52), BigInt(5))).toBe(BigInt(2598960));
        expect(calculatePermutationCombination({ n: "3", r: "5" }).ok).toBe(false);
    });
});
