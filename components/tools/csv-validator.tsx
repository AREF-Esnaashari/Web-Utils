"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { validateCsv } from "@/lib/stats-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "delimiter",
        "label": "Delimiter",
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
            },
            {
                "value": "pipe",
                "label": "Pipe"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: validateCsv(text, values) };
}

export function CsvValidatorPage() {
    return (
        <LiveTextTool
            name="CSV Validator"
            description="Check CSV for broken quotes, ragged rows and bad headers."
            options={OPTIONS}
            compute={compute}
            filename="csv-validator.txt"
        />
    );
}
