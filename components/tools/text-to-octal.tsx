"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { textToOctal } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "separator",
        "label": "Separator",
        "kind": "select",
        "defaultValue": "space",
        "options": [
            {
                "value": "space",
                "label": "Space"
            },
            {
                "value": "none",
                "label": "None"
            },
            {
                "value": "comma",
                "label": "Comma"
            },
            {
                "value": "newline",
                "label": "New line"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: textToOctal(text, values) };
}

export function TextToOctalPage() {
    return (
        <LiveTextTool
            name="Text To Octal"
            description="Convert text to octal UTF-8 byte values."
            options={OPTIONS}
            compute={compute}
            filename="text-to-octal.txt"
        />
    );
}
