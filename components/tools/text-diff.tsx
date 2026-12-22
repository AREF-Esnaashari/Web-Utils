"use client";

import { TwoInputTool, type TwoInputOption } from "@/components/tool-kit/two-input-tool";
import { textDiff } from "@/lib/diff-tools";

const OPTIONS: TwoInputOption[] = [
    {
        "id": "ignoreCase",
        "label": "Ignore case",
        "kind": "checkbox",
        "defaultValue": "false"
    },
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
        "defaultValue": "false"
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

export function TextDiffPage() {
    return (
        <TwoInputTool
            name="Text Diff"
            description="Compare two texts line by line and see what was added or removed."
            labels={["Original text","Changed text"]}
            placeholders={["",""]}
            options={OPTIONS}
            compute={textDiff}
            filename="text-diff.txt"
            colorize
        />
    );
}
