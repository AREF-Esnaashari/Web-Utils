"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { ratioCalc } from "@/lib/math-solvers";

const FIELDS: CalculatorField[] = [
    {
        "id": "ratio",
        "label": "Ratio",
        "defaultValue": "16:9",
        "hint": "e.g. 16:9, 1.5:2 or 2:3:5"
    },
    {
        "id": "amount",
        "label": "Amount to split (optional)",
        "defaultValue": ""
    },
    {
        "id": "scaleTo",
        "label": "Scale first part to (optional)",
        "defaultValue": ""
    }
];

export function RatioCalculatorPage() {
    return <CalculatorTool name="Ratio Calculator" description="Simplify ratios, scale them and split an amount in a given ratio." fields={FIELDS} compute={ratioCalc} />;
}
