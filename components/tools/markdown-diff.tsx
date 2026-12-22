"use client";

import { TwoInputTool, type TwoInputOption } from "@/components/tool-kit/two-input-tool";
import { textDiff } from "@/lib/diff-tools";

const OPTIONS: TwoInputOption[] = [
    {
        "id": "ignoreWhitespace",
        "label": "Ignore whitespace",
        "kind": "checkbox",
        "defaultValue": "false"
    },
    {
        "id": "words",
        "label": "Show word changes",
        "kind": "checkbox",
        "defaultValue": "true"
    },
    {
        "id": "context",
        "label": "Context lines",
        "kind": "select",
        "defaultValue": "3",
        "options": [
            {
                "value": "0",
                "label": "0"
            },
            {
                "value": "3",
                "label": "3"
            },
            {
                "value": "10",
                "label": "10"
            },
            {
                "value": "all",
                "label": "All"
            }
        ]
    }
];

export function MarkdownDiffPage() {
    return (
        <TwoInputTool
            name="Markdown Diff"
            description="Compare two Markdown documents and see the changed lines and words."
            labels={["Original Markdown","Changed Markdown"]}
            placeholders={["",""]}
            options={OPTIONS}
            compute={textDiff}
            filename="markdown-diff.txt"
            colorize
        />
    );
}
