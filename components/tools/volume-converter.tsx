"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { unitConverter, unitDefaultFrom, unitOptions } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    { id: "value", label: "Value", defaultValue: "1" },
    { id: "from", label: "From", defaultValue: unitDefaultFrom("volume"), kind: "select", options: unitOptions("volume") },
];

const compute = unitConverter("volume");

export function VolumeConverterPage() {
    return <CalculatorTool name="Volume Converter" description="Convert between litres, gallons, cups, millilitres and more." fields={FIELDS} compute={compute} />;
}
