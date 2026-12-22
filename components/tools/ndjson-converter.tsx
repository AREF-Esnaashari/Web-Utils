"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { ndjsonConvert } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "direction",
        "label": "Direction",
        "kind": "select",
        "defaultValue": "to-ndjson",
        "options": [
            {
                "value": "to-ndjson",
                "label": "JSON array to NDJSON"
            },
            {
                "value": "to-json",
                "label": "NDJSON to JSON array"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: ndjsonConvert(text, values) };
}

export function NdjsonConverterPage() {
    return (
        <LiveTextTool
            name="NDJSON Converter"
            description="Convert between a JSON array and newline-delimited JSON (NDJSON, JSON Lines)."
            options={OPTIONS}
            compute={compute}
            filename="ndjson-converter.txt"
        />
    );
}
