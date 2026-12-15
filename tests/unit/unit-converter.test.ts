import { describe, expect, it } from "vitest";
import { convertAll, convertUnit, formatQuantity, parseQuantity, UNIT_CATEGORIES } from "@/lib/unit-convert";
import { unitConverter } from "@/lib/tools/calc";

describe("Unit Converter", () => {
    it("converts length with exact international factors", () => {
        expect(convertUnit(1, "length", "mi", "km")).toBeCloseTo(1.609344, 12);
        expect(convertUnit(12, "length", "in", "ft")).toBeCloseTo(1, 12);
        expect(convertUnit(1, "length", "nmi", "m")).toBe(1852);
    });

    it("converts mass, volume, area, speed, time and data", () => {
        expect(convertUnit(1, "mass", "lb", "kg")).toBeCloseTo(0.45359237, 12);
        expect(convertUnit(1, "volume", "gal-us", "l")).toBeCloseTo(3.785411784, 12);
        expect(convertUnit(1, "volume", "cup-us", "floz-us")).toBeCloseTo(8, 12);
        expect(convertUnit(1, "area", "acre", "m2")).toBeCloseTo(4046.8564224, 9);
        expect(convertUnit(100, "speed", "kmh", "ms")).toBeCloseTo(27.7777777778, 9);
        expect(convertUnit(1.5, "time", "h", "min")).toBe(90);
        expect(convertUnit(1, "data", "gib", "mb")).toBeCloseTo(1073.741824, 9);
        expect(convertUnit(1, "data", "b", "bit")).toBe(8);
    });

    it("converts temperature through Kelvin", () => {
        expect(convertUnit(100, "temperature", "c", "f")).toBeCloseTo(212, 12);
        expect(convertUnit(32, "temperature", "f", "c")).toBeCloseTo(0, 12);
        expect(convertUnit(0, "temperature", "k", "c")).toBeCloseTo(-273.15, 12);
        expect(convertUnit(-40, "temperature", "c", "f")).toBeCloseTo(-40, 12);
    });

    it("round-trips every unit in every category", () => {
        for (const category of UNIT_CATEGORIES) {
            for (const unit of category.units) {
                const there = convertUnit(42, category.id, unit.id, category.defaultTo);
                expect(convertUnit(there, category.id, category.defaultTo, unit.id)).toBeCloseTo(42, 6);
            }
        }
    });

    it("returns the same value when from and to match", () => {
        expect(convertUnit(7.25, "mass", "kg", "kg")).toBe(7.25);
    });

    it("rejects temperatures below absolute zero and negative amounts", () => {
        expect(() => convertUnit(-300, "temperature", "c", "k")).toThrow("absolute zero");
        expect(() => convertUnit(-1, "length", "m", "ft")).toThrow("cannot be negative");
    });

    it("rejects unknown categories and units from another category", () => {
        expect(() => convertUnit(1, "colour", "m", "ft")).toThrow("Unknown category");
        expect(() => convertUnit(1, "length", "kg", "m")).toThrow("is not a length unit");
    });

    it("parses grouped and scientific input and rejects text", () => {
        expect(parseQuantity(" 1,234.5 ")).toBe(1234.5);
        expect(parseQuantity("2e3")).toBe(2000);
        expect(() => parseQuantity("")).toThrow("Enter a value");
        expect(() => parseQuantity("ten")).toThrow("is not a number");
    });

    it("formats without float noise", () => {
        expect(formatQuantity(0.1 + 0.2)).toBe("0.3");
        expect(formatQuantity(1609.344)).toBe("1,609.344");
        expect(formatQuantity(1e-12)).toBe("1e-12");
    });

    it("lists the value in every unit of the category", () => {
        const result = convertAll("1", "length", "km", "mi");
        expect(result.text).toBe("1 km = 0.6213711922 mi");
        expect(result.table).toHaveLength(UNIT_CATEGORIES.find((c) => c.id === "length")!.units.length);
        expect(result.table.find((row) => row.unit.id === "m")?.text).toBe("1,000");
    });

    it("keeps the calc wrapper working with named fields", () => {
        expect(unitConverter({ value: "0", category: "temperature", from: "c", to: "f" })).toBe("0 °C = 32 °F");
        expect(() => unitConverter({ value: "x", category: "length", from: "m", to: "ft" })).toThrow("is not a number");
    });
});
