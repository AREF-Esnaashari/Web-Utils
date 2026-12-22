"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { formatMarkdown } from "@/lib/parsers";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "bullet",
        "label": "Bullet",
        "kind": "select",
        "defaultValue": "-",
        "options": [
            {
                "value": "-",
                "label": "-"
            },
            {
                "value": "*",
                "label": "*"
            },
            {
                "value": "+",
                "label": "+"
            }
        ]
    },
    {
        "id": "renumber",
        "label": "Renumber ordered lists",
        "kind": "checkbox",
        "defaultValue": "true"
    },
    {
        "id": "hardBreaks",
        "label": "Keep two-space line breaks",
        "kind": "checkbox",
        "defaultValue": "true"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: formatMarkdown(text, values) };
}

export function MarkdownFormatterPage() {
    return (
        <LiveTextTool
            name="Markdown Formatter"
            description="Tidy Markdown: consistent list markers, heading spacing and numbering."
            options={OPTIONS}
            compute={compute}
            filename="markdown-formatter.txt"
        />
    );
}
