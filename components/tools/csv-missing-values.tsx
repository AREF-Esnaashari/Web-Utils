"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { csvMissingValues } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "delimiter",
        "label": "Input delimiter",
        "kind": "select",
        "defaultValue": "auto",
        "options": [
            {
                "value": "auto",
                "label": "Detect"
            },
            {
                "value": "comma",
                "label": "Comma"
            },
            {
                "value": "tab",
                "label": "Tab"
            },
            {
                "value": "semicolon",
                "label": "Semicolon"
            },
            {
                "value": "pipe",
                "label": "Pipe"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "stats", rows: csvMissingValues(text, values) };
}

export function CsvMissingValuesPage() {
    return (
        <LiveTextTool
            name="CSV Missing Values"
            description="Count empty and missing values in each CSV column."
            options={OPTIONS}
            compute={compute}
            filename="csv-missing-values.txt"
        />
    );
}
