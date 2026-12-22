"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateNpvIrr } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "rate",
        label: "Discount rate (%)",
        defaultValue: "10"
    },
    {
        id: "flows",
        label: "Cash flows (period 0 first)",
        defaultValue: "-10000\n3000\n4200\n6800",
        kind: "textarea",
        hint: "One per line or comma-separated. Enter the initial investment as a negative number."
    }
];

export function NpvIrrCalculatorPage() {
    return (
        <CalculatorTool
            name="NPV and IRR Calculator"
            description="Calculate net present value and internal rate of return from a list of cash flows."
            fields={FIELDS}
            compute={calculateNpvIrr}
        />
    );
}
