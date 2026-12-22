"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { textToHex } from "@/lib/dev-codecs";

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
    },
    {
        "id": "prefix",
        "label": "Prefix",
        "kind": "select",
        "defaultValue": "none",
        "options": [
            {
                "value": "none",
                "label": "None"
            },
            {
                "value": "0x",
                "label": "0x"
            },
            {
                "value": "\\x",
                "label": "\\x"
            }
        ]
    },
    {
        "id": "case",
        "label": "Letter case",
        "kind": "select",
        "defaultValue": "lower",
        "options": [
            {
                "value": "lower",
                "label": "Lowercase"
            },
            {
                "value": "upper",
                "label": "Uppercase"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: textToHex(text, values) };
}

export function TextToHexPage() {
    return (
        <LiveTextTool
            name="Text To Hex"
            description="Convert text to hexadecimal UTF-8 bytes."
            options={OPTIONS}
            compute={compute}
            filename="text-to-hex.txt"
        />
    );
}
