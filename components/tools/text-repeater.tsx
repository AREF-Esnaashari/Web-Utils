"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { repeatText } from "@/lib/text-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "count",
        "label": "Repeat count",
        "kind": "number",
        "defaultValue": "3"
    },
    {
        "id": "separator",
        "label": "Separator",
        "kind": "select",
        "defaultValue": "newline",
        "options": [
            {
                "value": "newline",
                "label": "New line"
            },
            {
                "value": "space",
                "label": "Space"
            },
            {
                "value": "comma",
                "label": "Comma"
            },
            {
                "value": "none",
                "label": "None"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: repeatText(text, values) };
}

export function TextRepeaterPage() {
    return (
        <LiveTextTool
            name="Text Repeater"
            description="Repeat text any number of times with a separator."
            options={OPTIONS}
            compute={compute}
            filename="text-repeater.txt"
        />
    );
}
