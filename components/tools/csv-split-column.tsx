"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { csvSplitColumn } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "column",
        "label": "Column to split",
        "kind": "text",
        "defaultValue": "",
        "hint": "Name or number"
    },
    {
        "id": "separator",
        "label": "Split on",
        "kind": "text",
        "defaultValue": " "
    },
    {
        "id": "max",
        "label": "Maximum parts (0 = no limit)",
        "kind": "number",
        "defaultValue": "0"
    },
    {
        "id": "remove",
        "label": "Remove the original column",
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
    return { kind: "text", text: csvSplitColumn(text, values) };
}

export function CsvSplitColumnPage() {
    return (
        <LiveTextTool
            name="CSV Split Column"
            description="Split one CSV column into several by a separator."
            options={OPTIONS}
            compute={compute}
            filename="csv-split-column.txt"
        />
    );
}
