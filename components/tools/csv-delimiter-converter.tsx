"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { convertDelimiter } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "from",
        "label": "From",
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
    },
    {
        "id": "to",
        "label": "To",
        "kind": "select",
        "defaultValue": "semicolon",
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
    return { kind: "text", text: convertDelimiter(text, values) };
}

export function CsvDelimiterConverterPage() {
    return (
        <LiveTextTool
            name="CSV Delimiter Converter"
            description="Change a CSV's delimiter between comma, semicolon, tab and pipe."
            options={OPTIONS}
            compute={compute}
            filename="csv-delimiter-converter.txt"
        />
    );
}
