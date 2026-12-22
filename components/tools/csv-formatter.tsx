"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { formatCsv } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "quote",
        "label": "Style",
        "kind": "select",
        "defaultValue": "minimal",
        "options": [
            {
                "value": "minimal",
                "label": "Quote only when needed"
            },
            {
                "value": "all",
                "label": "Quote every cell"
            },
            {
                "value": "aligned",
                "label": "Aligned columns (for reading)"
            }
        ]
    },
    {
        "id": "to",
        "label": "Output delimiter",
        "kind": "select",
        "defaultValue": "comma",
        "options": [
            {
                "value": "comma",
                "label": "Comma"
            },
            {
                "value": "semicolon",
                "label": "Semicolon"
            },
            {
                "value": "tab",
                "label": "Tab"
            }
        ]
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
    return { kind: "text", text: formatCsv(text, values) };
}

export function CsvFormatterPage() {
    return (
        <LiveTextTool
            name="CSV Formatter"
            description="Re-format CSV with consistent quoting or as an aligned text table."
            options={OPTIONS}
            compute={compute}
            filename="csv-formatter.txt"
        />
    );
}
