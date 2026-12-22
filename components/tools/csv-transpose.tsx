"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { transposeCsv } from "@/lib/data-tools";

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
    return { kind: "text", text: transposeCsv(text, values) };
}

export function CsvTransposePage() {
    return (
        <LiveTextTool
            name="CSV Transpose"
            description="Swap the rows and columns of a CSV."
            options={OPTIONS}
            compute={compute}
            filename="csv-transpose.txt"
        />
    );
}
