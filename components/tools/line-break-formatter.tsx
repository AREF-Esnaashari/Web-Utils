"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { formatLineBreaks } from "@/lib/dev-formatters";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "mode",
        "label": "Mode",
        "kind": "select",
        "defaultValue": "social",
        "options": [
            {
                "value": "social",
                "label": "Keep paragraph spacing for social"
            },
            {
                "value": "single",
                "label": "Remove blank lines"
            },
            {
                "value": "double",
                "label": "Blank line between lines"
            },
            {
                "value": "join",
                "label": "Join into one line"
            }
        ]
    },
    {
        "id": "blank",
        "label": "Blank-line character",
        "kind": "select",
        "defaultValue": "braille",
        "options": [
            {
                "value": "braille",
                "label": "Braille blank (most apps)"
            },
            {
                "value": "hangul",
                "label": "Hangul filler"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: formatLineBreaks(text, values) };
}

export function LineBreakFormatterPage() {
    return (
        <LiveTextTool
            name="Line Break Formatter"
            description="Keep line breaks and paragraph spacing in Instagram, LinkedIn and TikTok captions."
            options={OPTIONS}
            compute={compute}
            filename="line-break-formatter.txt"
        />
    );
}
