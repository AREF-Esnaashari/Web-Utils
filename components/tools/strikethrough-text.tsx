"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { strikethroughText } from "@/lib/text-styles";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "style",
        "label": "Line",
        "kind": "select",
        "defaultValue": "strike",
        "options": [
            {
                "value": "strike",
                "label": "Strikethrough s̶"
            },
            {
                "value": "slash",
                "label": "Slash s̸"
            },
            {
                "value": "underline",
                "label": "Underline s̲"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: strikethroughText(text, values) };
}

export function StrikethroughTextPage() {
    return (
        <LiveTextTool
            name="Strikethrough Text"
            description="Cross out text with s̶t̶r̶i̶k̶e̶t̶h̶r̶o̶u̶g̶h̶ that works in any app."
            options={OPTIONS}
            compute={compute}
            filename="strikethrough-text.txt"
        />
    );
}
