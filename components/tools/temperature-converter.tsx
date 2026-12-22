"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { unitConverter, unitDefaultFrom, unitOptions } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    { id: "value", label: "Value", defaultValue: "1" },
    { id: "from", label: "From", defaultValue: unitDefaultFrom("temperature"), kind: "select", options: unitOptions("temperature") },
];

const compute = unitConverter("temperature");

export function TemperatureConverterPage() {
    return <CalculatorTool name="Temperature Converter" description="Convert between Celsius, Fahrenheit and Kelvin." fields={FIELDS} compute={compute} />;
}
