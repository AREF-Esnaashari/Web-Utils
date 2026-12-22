"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { analyzeCsv } from "@/lib/data-tools";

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
    return { kind: "stats", rows: analyzeCsv(text, values) };
}

export function CsvAnalyzerPage() {
    return (
        <LiveTextTool
            name="CSV Analyzer"
            description="Profile a CSV: row and column counts, types, unique and missing values."
            options={OPTIONS}
            compute={compute}
            filename="csv-analyzer.txt"
        />
    );
}
