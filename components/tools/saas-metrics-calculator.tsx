"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateSaasMetrics } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "mrr",
        label: "MRR",
        defaultValue: "50000"
    },
    {
        id: "customers",
        label: "Customers at start of month",
        defaultValue: "500"
    },
    {
        id: "churned",
        label: "Customers lost this month",
        defaultValue: "15"
    },
    {
        id: "cac",
        label: "Customer acquisition cost",
        defaultValue: "600",
        hint: "Optional."
    },
    {
        id: "margin",
        label: "Gross margin (%)",
        defaultValue: "80"
    }
];

export function SaasMetricsCalculatorPage() {
    return (
        <CalculatorTool
            name="SaaS Metrics Calculator"
            description="Calculate ARR, ARPU, churn, LTV, LTV:CAC and CAC payback for a subscription business."
            fields={FIELDS}
            compute={calculateSaasMetrics}
        />
    );
}
