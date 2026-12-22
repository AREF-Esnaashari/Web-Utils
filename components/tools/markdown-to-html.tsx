"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { markdownToHtmlDocument } from "@/lib/parsers";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "ids",
        "label": "Add heading ids",
        "kind": "checkbox",
        "defaultValue": "false"
    },
    {
        "id": "wrap",
        "label": "Wrap in a full HTML document",
        "kind": "checkbox",
        "defaultValue": "false"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: markdownToHtmlDocument(text, values) };
}

export function MarkdownToHtmlPage() {
    return (
        <LiveTextTool
            name="Markdown To HTML"
            description="Convert Markdown to clean HTML."
            options={OPTIONS}
            compute={compute}
            filename="markdown-to-html.txt"
        />
    );
}
