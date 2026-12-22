"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { markdownToc } from "@/lib/text-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "depth",
        "label": "Maximum heading depth",
        "kind": "number",
        "defaultValue": "3"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: markdownToc(text, values) };
}

export function MarkdownTocGeneratorPage() {
    return (
        <LiveTextTool
            name="Markdown TOC Generator"
            description="Build a linked table of contents from Markdown headings."
            options={OPTIONS}
            compute={compute}
            filename="markdown-toc-generator.txt"
        />
    );
}
