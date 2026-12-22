"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { unitConverter, unitDefaultFrom, unitOptions } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    { id: "value", label: "Value", defaultValue: "1" },
    { id: "from", label: "From", defaultValue: unitDefaultFrom("data"), kind: "select", options: unitOptions("data") },
];

const compute = unitConverter("data");

export function DataSizeConverterPage() {
    return <CalculatorTool name="Data Size Converter" description="Convert between bytes, KB, MB, GB, TB and binary KiB, MiB and GiB." fields={FIELDS} compute={compute} />;
}
