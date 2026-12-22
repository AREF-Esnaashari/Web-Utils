"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { unicodeCodePoints } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "format",
        "label": "Format",
        "kind": "select",
        "defaultValue": "u+",
        "options": [
            {
                "value": "u+",
                "label": "U+XXXX"
            },
            {
                "value": "hex",
                "label": "Hex"
            },
            {
                "value": "decimal",
                "label": "Decimal"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: unicodeCodePoints(text, values) };
}

export function UnicodeCodePointsPage() {
    return (
        <LiveTextTool
            name="Unicode Code Points"
            description="List the Unicode code point of every character."
            options={OPTIONS}
            compute={compute}
            filename="unicode-code-points.txt"
        />
    );
}
