"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { htmlTable } from "@/lib/dev-helpers";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "header",
        "label": "First row",
        "kind": "select",
        "defaultValue": "true",
        "options": [
            {
                "value": "true",
                "label": "Is a header"
            },
            {
                "value": "false",
                "label": "Is data"
            }
        ]
    },
    {
        "id": "caption",
        "label": "Caption (optional)",
        "kind": "text",
        "defaultValue": ""
    },
    {
        "id": "className",
        "label": "CSS class (optional)",
        "kind": "text",
        "defaultValue": ""
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: htmlTable(text, values) };
}

export function HtmlTableGeneratorPage() {
    return (
        <LiveTextTool
            name="HTML Table Generator"
            description="Turn CSV or TSV into a clean, accessible HTML table."
            options={OPTIONS}
            compute={compute}
            filename="html-table-generator.txt"
        />
    );
}
