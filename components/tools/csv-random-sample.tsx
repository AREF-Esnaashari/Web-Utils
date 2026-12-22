"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { csvRandomSample } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "size",
        "label": "Sample size",
        "kind": "number",
        "defaultValue": "10"
    },
    {
        "id": "seed",
        "label": "Seed (optional)",
        "kind": "text",
        "defaultValue": "",
        "hint": "Same seed gives the same sample"
    },
    {
        "id": "keepOrder",
        "label": "Keep original row order",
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
    return { kind: "text", text: csvRandomSample(text, values) };
}

export function CsvRandomSamplePage() {
    return (
        <LiveTextTool
            name="CSV Random Sample"
            description="Pick a random sample of rows from a CSV."
            options={OPTIONS}
            compute={compute}
            filename="csv-random-sample.txt"
        />
    );
}
