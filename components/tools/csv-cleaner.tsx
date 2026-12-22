"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { cleanCsv } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "trim",
        "label": "Trim and collapse spaces in cells",
        "kind": "checkbox",
        "defaultValue": "true"
    },
    {
        "id": "emptyRows",
        "label": "Remove empty rows",
        "kind": "checkbox",
        "defaultValue": "true"
    },
    {
        "id": "emptyColumns",
        "label": "Remove empty columns",
        "kind": "checkbox",
        "defaultValue": "false"
    },
    {
        "id": "dedupe",
        "label": "Remove duplicate rows",
        "kind": "checkbox",
        "defaultValue": "false"
    },
    {
        "id": "pad",
        "label": "Pad short rows",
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
    return { kind: "text", text: cleanCsv(text, values) };
}

export function CsvCleanerPage() {
    return (
        <LiveTextTool
            name="CSV Cleaner"
            description="Trim cells, drop empty rows and columns and remove duplicate rows."
            options={OPTIONS}
            compute={compute}
            filename="csv-cleaner.txt"
        />
    );
}
