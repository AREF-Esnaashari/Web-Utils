"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { unitConverter, unitDefaultFrom, unitOptions } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    { id: "value", label: "Value", defaultValue: "1" },
    { id: "from", label: "From", defaultValue: unitDefaultFrom("length"), kind: "select", options: unitOptions("length") },
];

const compute = unitConverter("length");

export function LengthConverterPage() {
    return <CalculatorTool name="Length Converter" description="Convert between metres, feet, inches, miles, kilometres and more." fields={FIELDS} compute={compute} />;
}
