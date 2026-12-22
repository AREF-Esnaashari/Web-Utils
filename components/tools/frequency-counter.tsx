"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { frequencyCount } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "mode",
        "label": "Count",
        "kind": "select",
        "defaultValue": "lines",
        "options": [
            {
                "value": "lines",
                "label": "Lines"
            },
            {
                "value": "words",
                "label": "Words"
            },
            {
                "value": "characters",
                "label": "Characters"
            }
        ]
    },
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
        "id": "ignoreCase",
        "label": "Ignore case",
        "kind": "checkbox",
        "defaultValue": "true"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: frequencyCount(text, values) };
}

export function FrequencyCounterPage() {
    return (
        <LiveTextTool
            name="Frequency Counter"
            description="Count how often each line, word or character appears."
            options={OPTIONS}
            compute={compute}
            filename="frequency-counter.txt"
        />
    );
}
