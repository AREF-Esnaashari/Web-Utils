"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { normalizeUnicode } from "@/lib/text-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "form",
        "label": "Normalization form",
        "kind": "select",
        "defaultValue": "NFC",
        "options": [
            {
                "value": "NFC",
                "label": "NFC (composed)"
            },
            {
                "value": "NFD",
                "label": "NFD (decomposed)"
            },
            {
                "value": "NFKC",
                "label": "NFKC (compatibility composed)"
            },
            {
                "value": "NFKD",
                "label": "NFKD (compatibility decomposed)"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: normalizeUnicode(text, values) };
}

export function UnicodeNormalizerPage() {
    return (
        <LiveTextTool
            name="Unicode Normalizer"
            description="Convert text to NFC, NFD, NFKC or NFKD Unicode normalization form."
            options={OPTIONS}
            compute={compute}
            filename="unicode-normalizer.txt"
        />
    );
}
