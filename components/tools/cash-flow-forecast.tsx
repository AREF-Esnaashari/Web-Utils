"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { cashFlowForecast } from "@/lib/extra-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "start",
        "label": "Starting cash",
        "type": "number",
        "defaultValue": "50000"
    },
    {
        "id": "income",
        "label": "Monthly income",
        "type": "number",
        "defaultValue": "20000"
    },
    {
        "id": "expenses",
        "label": "Monthly expenses",
        "type": "number",
        "defaultValue": "25000"
    },
    {
        "id": "growth",
        "label": "Income growth per month (%)",
        "type": "number",
        "defaultValue": "5"
    },
    {
        "id": "costGrowth",
        "label": "Expense growth per month (%)",
        "type": "number",
        "defaultValue": "1"
    },
    {
        "id": "months",
        "label": "Months",
        "type": "number",
        "defaultValue": "12"
    }
];

export function CashFlowForecastPage() {
    return <FormTool name="Cash Flow Forecast" description="Forecast monthly cash flow and runway from income, expenses and growth." fields={FIELDS} calculate={(fields) => cashFlowForecast(fields)} />;
}
