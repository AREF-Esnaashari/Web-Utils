"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { csvMergeColumns } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "columns",
        "label": "Columns to merge",
        "kind": "text",
        "defaultValue": "",
        "hint": "Comma-separated names or numbers, e.g. first,last"
    },
    {
        "id": "separator",
        "label": "Join with",
        "kind": "text",
        "defaultValue": " "
    },
    {
        "id": "name",
        "label": "New column name",
        "kind": "text",
        "defaultValue": ""
    },
    {
        "id": "remove",
        "label": "Remove the merged columns",
        "kind": "checkbox",
        "defaultValue": "true"
    },
    {
        "id": "skipEmpty",
        "label": "Skip empty values",
        "kind": "checkbox",
        "defaultValue": "true"
    },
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
    return { kind: "text", text: csvMergeColumns(text, values) };
}

export function CsvMergeColumnsPage() {
    return (
        <LiveTextTool
            name="CSV Merge Columns"
            description="Combine two or more CSV columns into one."
            options={OPTIONS}
            compute={compute}
            filename="csv-merge-columns.txt"
        />
    );
}
