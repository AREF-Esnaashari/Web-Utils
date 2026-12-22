"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { csvDuplicateRows } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "mode",
        "label": "Action",
        "kind": "select",
        "defaultValue": "remove",
        "options": [
            {
                "value": "remove",
                "label": "Remove duplicates"
            },
            {
                "value": "show",
                "label": "Show duplicates only"
            }
        ]
    },
    {
        "id": "columns",
        "label": "Compare columns (optional)",
        "kind": "text",
        "defaultValue": "",
        "hint": "Comma-separated names or numbers; empty compares whole rows"
    },
    {
        "id": "ignoreCase",
        "label": "Ignore case",
        "kind": "checkbox",
        "defaultValue": "false"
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
    return { kind: "text", text: csvDuplicateRows(text, values) };
}

export function CsvDuplicateRowsPage() {
    return (
        <LiveTextTool
            name="CSV Duplicate Rows"
            description="Remove or list duplicate rows in a CSV."
            options={OPTIONS}
            compute={compute}
            filename="csv-duplicate-rows.txt"
        />
    );
}
