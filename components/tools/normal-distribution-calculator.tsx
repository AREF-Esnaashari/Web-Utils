"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { normalDistribution } from "@/lib/stats-tools";

const FIELDS: CalculatorField[] = [
    {
        "id": "mean",
        "label": "Mean (μ)",
        "defaultValue": "0"
    },
    {
        "id": "sd",
        "label": "Standard deviation (σ)",
        "defaultValue": "1"
    },
    {
        "id": "x",
        "label": "x",
        "defaultValue": "1.96"
    },
    {
        "id": "x2",
        "label": "Upper bound for a range (optional)",
        "defaultValue": ""
    }
];

export function NormalDistributionCalculatorPage() {
    return <CalculatorTool name="Normal Distribution Calculator" description="Find z-scores and probabilities for a normal distribution." fields={FIELDS} compute={normalDistribution} />;
}
