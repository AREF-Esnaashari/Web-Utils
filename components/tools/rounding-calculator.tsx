"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { ROUNDING_MODES } from "@/lib/decimal-string";
import { calculateRounding } from "@/lib/rounding-calculator";

const FIELDS: CalculatorField[] = [
    { id: "value", label: "Number", defaultValue: "1234.5678", hint: "Decimals and e-notation such as 1.5e-3 work." },
    {
        id: "target",
        label: "Round to",
        defaultValue: "places",
        kind: "select",
        options: [
            { value: "places", label: "Decimal places" },
            { value: "ones", label: "Nearest whole number" },
            { value: "tens", label: "Nearest ten" },
            { value: "hundreds", label: "Nearest hundred" },
            { value: "thousands", label: "Nearest thousand" },
            { value: "multiple", label: "Nearest multiple of…" },
        ],
    },
    { id: "places", label: "Decimal places", defaultValue: "2", showWhen: { field: "target", values: ["places"] } },
    {
        id: "multiple",
        label: "Multiple",
        defaultValue: "0.25",
        hint: "For example 5, 0.05 or 0.25.",
        showWhen: { field: "target", values: ["multiple"] },
    },
    { id: "mode", label: "Rounding method", defaultValue: "halfUp", kind: "select", options: ROUNDING_MODES },
];

export function RoundingCalculatorPage() {
    return (
        <CalculatorTool
            name="Rounding Calculator"
            description="Round a number to decimal places, the nearest ten, hundred or any multiple, using half up, banker's rounding, ceiling, floor or truncation."
            fields={FIELDS}
            compute={calculateRounding}
        />
    );
}
