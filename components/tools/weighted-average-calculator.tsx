"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateWeightedAverage } from "@/lib/weighted-average-calculator";

const FIELDS: CalculatorField[] = [
    {
        id: "pairs",
        label: "Values and weights",
        defaultValue: "85, 30%\n92, 20%\n78, 50%",
        kind: "textarea",
        hint: "One \"value, weight\" pair per line. Weights can be numbers or percentages; a missing weight counts as 1.",
    },
];

export function WeightedAverageCalculatorPage() {
    return (
        <CalculatorTool
            name="Weighted Average Calculator"
            description="Calculate the weighted mean of values such as grades or prices from value and weight pairs."
            fields={FIELDS}
            compute={calculateWeightedAverage}
        />
    );
}
