import { describe, expect, it } from "vitest";
import { calculateAverage, mean, median, modes } from "@/lib/average-calculator";
import { bmiCategory, calculateBmi } from "@/lib/bmi-calculator";
import { calculateElectricityCost } from "@/lib/electricity-cost-calculator";
import { calculateFuelCost } from "@/lib/fuel-cost-calculator";
import { calculateOhmsLaw, solveOhms } from "@/lib/ohms-law";
import { calculateRounding } from "@/lib/rounding-calculator";
import { calculateScientificNotation } from "@/lib/scientific-notation";
import { calculateSignificantFigures } from "@/lib/significant-figures";
import { calculateStandardDeviation, standardDeviation } from "@/lib/standard-deviation-calculator";
import { calculateWeightedAverage, parseWeightedPairs } from "@/lib/weighted-average-calculator";

describe("average and spread", () => {
    it("computes mean, median, modes and standard deviation", () => {
        expect(mean([1, 2, 3, 4])).toBe(2.5);
        expect(median([3, 1, 2])).toBe(2);
        expect(modes([1, 2, 2, 3])).toEqual([2]);
        expect(standardDeviation([2, 4, 4, 4, 5, 5, 7, 9], "population")).toBe(2);
        expect(standardDeviation([2, 4, 4, 4, 5, 5, 7, 9], "sample")).toBeCloseTo(2.138, 3);
    });
    it("rejects empty input", () => {
        expect(calculateAverage({}).ok).toBe(false);
        expect(calculateStandardDeviation({}).ok).toBe(false);
        expect(calculateWeightedAverage({}).ok).toBe(false);
        expect(parseWeightedPairs("90 2\n80 1").length).toBe(2);
    });
});

describe("BMI", () => {
    it("classifies and calculates", () => {
        expect(bmiCategory(17)).toMatch(/under/i);
        expect(bmiCategory(22)).toMatch(/normal|healthy/i);
        expect(bmiCategory(31)).toMatch(/obes/i);
        expect(calculateBmi({ units: "metric", kg: "70", cm: "175" }).ok).toBe(true);
        expect(calculateBmi({ units: "metric", kg: "0", cm: "175" }).ok).toBe(false);
    });
});

describe("costs", () => {
    it("calculates fuel and electricity cost", () => {
        expect(calculateFuelCost({ units: "metric", distance: "250", economy: "6.5", price: "1.80", trip: "one", people: "1" }).ok).toBe(true);
        expect(calculateFuelCost({ units: "metric", distance: "-1", economy: "6.5", price: "1.80", trip: "one", people: "1" }).ok).toBe(false);
        expect(calculateElectricityCost({ power: "1500", unit: "W", hours: "3", rate: "0.15", quantity: "1", days: "30" }).ok).toBe(true);
        expect(calculateElectricityCost({ power: "", unit: "W", hours: "3", rate: "0.15", quantity: "1", days: "30" }).ok).toBe(false);
    });
});

describe("Ohm's law", () => {
    it("solves from voltage and resistance", () => {
        const r = solveOhms("VR", 12, 6);
        expect(r.I).toBe(2);
        expect(r.P).toBe(24);
        expect(calculateOhmsLaw({}).ok).toBe(false);
    });
});

describe("number formatting", () => {
    it("rounds, converts to scientific notation and counts significant figures", () => {
        expect(calculateRounding({ value: "1234.5678", target: "places", places: "2", multiple: "0.25", mode: "halfUp" }).ok).toBe(true);
        expect(calculateRounding({ value: "abc", target: "places", places: "2", multiple: "0.25", mode: "halfUp" }).ok).toBe(false);
        expect(calculateScientificNotation({ value: "0.000123400" }).ok).toBe(true);
        expect(calculateScientificNotation({ value: "" }).ok).toBe(false);
        const sig = calculateSignificantFigures({ value: "0.004050" });
        expect(sig.ok && sig.rows.some((row) => row.value.includes("4"))).toBe(true);
        expect(calculateSignificantFigures({ value: "x" }).ok).toBe(false);
    });
});
