"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { pivotCsv } from "@/lib/stats-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "rows",
        "label": "Row field",
        "kind": "text",
        "defaultValue": "region"
    },
    {
        "id": "columns",
        "label": "Column field (optional)",
        "kind": "text",
        "defaultValue": "product"
    },
    {
        "id": "values",
        "label": "Value field",
        "kind": "text",
        "defaultValue": "sales"
    },
    {
        "id": "agg",
        "label": "Summarise by",
        "kind": "select",
        "defaultValue": "sum",
        "options": [
            {
                "value": "sum",
                "label": "Sum"
            },
            {
                "value": "count",
                "label": "Count"
            },
            {
                "value": "avg",
                "label": "Average"
            },
            {
                "value": "min",
                "label": "Minimum"
            },
            {
                "value": "max",
                "label": "Maximum"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: pivotCsv(text, values) };
}

export function CsvPivotTablePage() {
    return (
        <LiveTextTool
            name="CSV Pivot Table"
            description="Summarise CSV data with a pivot table (sum, count, average, min, max)."
            options={OPTIONS}
            compute={compute}
            filename="csv-pivot-table.txt"
        />
    );
}
