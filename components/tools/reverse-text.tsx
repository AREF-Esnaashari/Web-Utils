"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { reverseText } from "@/lib/text-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "mode",
        "label": "Reverse",
        "kind": "select",
        "defaultValue": "characters",
        "options": [
            {
                "value": "characters",
                "label": "Characters"
            },
            {
                "value": "words",
                "label": "Words in each line"
            },
            {
                "value": "lines",
                "label": "Line order"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: reverseText(text, values) };
}

export function ReverseTextPage() {
    return (
        <LiveTextTool
            name="Reverse Text"
            description="Reverse text by characters, words or lines."
            options={OPTIONS}
            compute={compute}
            filename="reverse-text.txt"
        />
    );
}
