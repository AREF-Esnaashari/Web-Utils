"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { splitCsv } from "@/lib/extra-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "by",
        "label": "Split by",
        "kind": "select",
        "defaultValue": "rows",
        "options": [
            {
                "value": "rows",
                "label": "Rows per file"
            },
            {
                "value": "parts",
                "label": "Number of files"
            }
        ]
    },
    {
        "id": "n",
        "label": "Number",
        "kind": "number",
        "defaultValue": "100"
    },
    {
        "id": "header",
        "label": "Repeat the header in each file",
        "kind": "checkbox",
        "defaultValue": "true"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: splitCsv(text, values) };
}

export function CsvSplitterPage() {
    return (
        <LiveTextTool
            name="CSV Splitter"
            description="Split a large CSV into smaller files by rows or number of parts."
            options={OPTIONS}
            compute={compute}
            filename="csv-splitter.txt"
        />
    );
}
