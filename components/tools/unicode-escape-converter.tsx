"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { unicodeEscape } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "mode",
        "label": "Mode",
        "kind": "select",
        "defaultValue": "escape",
        "options": [
            {
                "value": "escape",
                "label": "Escape"
            },
            {
                "value": "unescape",
                "label": "Unescape"
            }
        ]
    },
    {
        "id": "style",
        "label": "Escape style",
        "kind": "select",
        "defaultValue": "js",
        "options": [
            {
                "value": "js",
                "label": "\\uXXXX (JavaScript/JSON)"
            },
            {
                "value": "es6",
                "label": "\\u{...} (ES6)"
            },
            {
                "value": "python",
                "label": "\\u / \\U (Python)"
            },
            {
                "value": "html",
                "label": "&#x...; (HTML)"
            },
            {
                "value": "css",
                "label": "\\XXXX (CSS)"
            }
        ]
    },
    {
        "id": "all",
        "label": "Escape ASCII characters too",
        "kind": "checkbox",
        "defaultValue": "false"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: unicodeEscape(text, values) };
}

export function UnicodeEscapeConverterPage() {
    return (
        <LiveTextTool
            name="Unicode Escape Converter"
            description="Escape text to \\uXXXX sequences or unescape them back."
            options={OPTIONS}
            compute={compute}
            filename="unicode-escape-converter.txt"
        />
    );
}
