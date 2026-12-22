"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { unitConverter, unitDefaultFrom, unitOptions } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    { id: "value", label: "Value", defaultValue: "1" },
    { id: "from", label: "From", defaultValue: unitDefaultFrom("speed"), kind: "select", options: unitOptions("speed") },
];

const compute = unitConverter("speed");

export function SpeedConverterPage() {
    return <CalculatorTool name="Speed Converter" description="Convert between km/h, mph, m/s, knots and more." fields={FIELDS} compute={compute} />;
}
