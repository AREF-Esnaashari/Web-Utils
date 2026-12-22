"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { unitConverter, unitDefaultFrom, unitOptions } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    { id: "value", label: "Value", defaultValue: "1" },
    { id: "from", label: "From", defaultValue: unitDefaultFrom("area"), kind: "select", options: unitOptions("area") },
];

const compute = unitConverter("area");

export function AreaConverterPage() {
    return <CalculatorTool name="Area Converter" description="Convert between square metres, square feet, acres, hectares and more." fields={FIELDS} compute={compute} />;
}
