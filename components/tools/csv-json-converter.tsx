"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { csvJsonConvert } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "direction",
        "label": "Direction",
        "kind": "select",
        "defaultValue": "csv-to-json",
        "options": [
            {
                "value": "csv-to-json",
                "label": "CSV to JSON objects"
            },
            {
                "value": "csv-to-arrays",
                "label": "CSV to JSON arrays"
            },
            {
                "value": "json-to-csv",
                "label": "JSON to CSV"
            }
        ]
    },
    {
        "id": "types",
        "label": "Detect numbers, booleans and empty as null",
        "kind": "checkbox",
        "defaultValue": "false"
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
    return { kind: "text", text: csvJsonConvert(text, values) };
}

export function CsvJsonConverterPage() {
    return (
        <LiveTextTool
            name="CSV JSON Converter"
            description="Convert CSV to JSON objects or arrays, or JSON back to CSV."
            options={OPTIONS}
            compute={compute}
            filename="csv-json-converter.txt"
        />
    );
}
