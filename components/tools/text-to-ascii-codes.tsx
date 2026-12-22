"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { textToAsciiCodes } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "base",
        "label": "Number base",
        "kind": "select",
        "defaultValue": "10",
        "options": [
            {
                "value": "10",
                "label": "Decimal"
            },
            {
                "value": "16",
                "label": "Hex"
            },
            {
                "value": "8",
                "label": "Octal"
            },
            {
                "value": "2",
                "label": "Binary"
            }
        ]
    },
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
    return { kind: "text", text: textToAsciiCodes(text, values) };
}

export function TextToAsciiCodesPage() {
    return (
        <LiveTextTool
            name="Text To ASCII Codes"
            description="Convert each character to its ASCII or Unicode code number."
            options={OPTIONS}
            compute={compute}
            filename="text-to-ascii-codes.txt"
        />
    );
}
