"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { markdownTable } from "@/lib/text-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "align",
        "label": "Column alignment",
        "kind": "select",
        "defaultValue": "left",
        "options": [
            {
                "value": "left",
                "label": "Left"
            },
            {
                "value": "center",
                "label": "Center"
            },
            {
                "value": "right",
                "label": "Right"
            },
            {
                "value": "none",
                "label": "Default"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: markdownTable(text, values) };
}

export function MarkdownTableGeneratorPage() {
    return (
        <LiveTextTool
            name="Markdown Table Generator"
            description="Turn CSV, TSV or pipe-separated rows into a Markdown table."
            options={OPTIONS}
            compute={compute}
            filename="markdown-table-generator.txt"
        />
    );
}
