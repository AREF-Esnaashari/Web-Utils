"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { letterFrequency } from "@/lib/text-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "sort",
        "label": "Sort",
        "kind": "select",
        "defaultValue": "count",
        "options": [
            {
                "value": "count",
                "label": "Most frequent first"
            },
            {
                "value": "alpha",
                "label": "Alphabetical"
            }
        ]
    },
    {
        "id": "caseSensitive",
        "label": "Case sensitive",
        "kind": "checkbox",
        "defaultValue": "false"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: letterFrequency(text, values) };
}

export function LetterFrequencyPage() {
    return (
        <LiveTextTool
            name="Letter Frequency"
            description="Count how often each letter and digit appears."
            options={OPTIONS}
            compute={compute}
            filename="letter-frequency.txt"
        />
    );
}
