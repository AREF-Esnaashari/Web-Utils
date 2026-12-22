"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { unitConverter, unitDefaultFrom, unitOptions } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    { id: "value", label: "Value", defaultValue: "1" },
    { id: "from", label: "From", defaultValue: unitDefaultFrom("mass"), kind: "select", options: unitOptions("mass") },
];

const compute = unitConverter("mass");

export function WeightConverterPage() {
    return <CalculatorTool name="Weight Converter" description="Convert between kilograms, pounds, ounces, grams, stone and more." fields={FIELDS} compute={compute} />;
}
