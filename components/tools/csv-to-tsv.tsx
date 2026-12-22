"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { csvToTsv } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "delimiter",
        "label": "Input delimiter",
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
                "value": "pipe",
                "label": "Pipe"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: csvToTsv(text, values) };
}

export function CsvToTsvPage() {
    return (
        <LiveTextTool
            name="CSV To TSV"
            description="Convert CSV to tab-separated values."
            options={OPTIONS}
            compute={compute}
            filename="csv-to-tsv.txt"
        />
    );
}
