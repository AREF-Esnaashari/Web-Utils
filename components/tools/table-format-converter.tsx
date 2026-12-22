"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { convertTable } from "@/lib/stats-tools";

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
                "value": "csv",
                "label": "CSV"
            },
            {
                "value": "tsv",
                "label": "TSV"
            },
            {
                "value": "json",
                "label": "JSON"
            },
            {
                "value": "markdown",
                "label": "Markdown"
            },
            {
                "value": "html",
                "label": "HTML"
            }
        ]
    },
    {
        "id": "to",
        "label": "To",
        "kind": "select",
        "defaultValue": "markdown",
        "options": [
            {
                "value": "markdown",
                "label": "Markdown"
            },
            {
                "value": "csv",
                "label": "CSV"
            },
            {
                "value": "tsv",
                "label": "TSV"
            },
            {
                "value": "json",
                "label": "JSON"
            },
            {
                "value": "html",
                "label": "HTML"
            },
            {
                "value": "ascii",
                "label": "ASCII table"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: convertTable(text, values) };
}

export function TableFormatConverterPage() {
    return (
        <LiveTextTool
            name="Table Format Converter"
            description="Convert tables between CSV, TSV, JSON, Markdown, HTML and ASCII."
            options={OPTIONS}
            compute={compute}
            filename="table-format-converter.txt"
        />
    );
}
