"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateAverage } from "@/lib/average-calculator";

const FIELDS: CalculatorField[] = [
    {
        id: "values",
        label: "Numbers",
        defaultValue: "12, 15, 18, 15, 22, 30",
        kind: "textarea",
        hint: "Separate with commas, spaces or new lines. Paste a spreadsheet column directly.",
    },
];

export function AverageCalculatorPage() {
    return (
        <CalculatorTool
            name="Average Calculator"
            description="Find the mean, median, mode, range, geometric and harmonic mean of a list of numbers."
            fields={FIELDS}
            compute={calculateAverage}
        />
    );
}
