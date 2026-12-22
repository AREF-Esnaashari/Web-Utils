"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { extractMarkdownLinks } from "@/lib/text-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "format",
        "label": "Output",
        "kind": "select",
        "defaultValue": "tsv",
        "options": [
            {
                "value": "tsv",
                "label": "Text and URL"
            },
            {
                "value": "urls",
                "label": "URLs only"
            },
            {
                "value": "csv",
                "label": "CSV"
            }
        ]
    },
    {
        "id": "unique",
        "label": "Remove duplicate URLs",
        "kind": "checkbox",
        "defaultValue": "true"
    },
    {
        "id": "images",
        "label": "Include images",
        "kind": "checkbox",
        "defaultValue": "false"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: extractMarkdownLinks(text, values) };
}

export function MarkdownLinkExtractorPage() {
    return (
        <LiveTextTool
            name="Markdown Link Extractor"
            description="List every link in a Markdown document."
            options={OPTIONS}
            compute={compute}
            filename="markdown-link-extractor.txt"
        />
    );
}
