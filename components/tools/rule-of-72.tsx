"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateRuleOf72 } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "rate",
        label: "Annual return (%)",
        defaultValue: "8"
    }
];

export function RuleOf72Page() {
    return (
        <CalculatorTool
            name="Rule of 72 Calculator"
            description="Estimate how many years an investment takes to double at a given annual return."
            fields={FIELDS}
            compute={calculateRuleOf72}
        />
    );
}
