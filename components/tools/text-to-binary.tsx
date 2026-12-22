"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { textToBinary } from "@/lib/dev-codecs";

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
    return { kind: "text", text: textToBinary(text, values) };
}

export function TextToBinaryPage() {
    return (
        <LiveTextTool
            name="Text To Binary"
            description="Convert text to binary (8-bit UTF-8 bytes)."
            options={OPTIONS}
            compute={compute}
            filename="text-to-binary.txt"
        />
    );
}
