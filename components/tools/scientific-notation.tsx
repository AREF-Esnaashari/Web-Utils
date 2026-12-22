"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateScientificNotation } from "@/lib/scientific-notation";

const FIELDS: CalculatorField[] = [
    {
        id: "value",
        label: "Number",
        defaultValue: "0.000123400",
        hint: "Decimal (123000), E notation (1.23e5) or 1.23 × 10^5.",
    },
    { id: "sigFigs", label: "Significant figures", defaultValue: "", hint: "Optional. Blank keeps the figures you typed." },
];

export function ScientificNotationPage() {
    return (
        <CalculatorTool
            name="Scientific Notation Converter"
            description="Convert numbers to and from scientific, E and engineering notation, with optional rounding to significant figures."
            fields={FIELDS}
            compute={calculateScientificNotation}
        />
    );
}
