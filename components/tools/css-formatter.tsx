"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { formatCss } from "@/lib/dev-helpers";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "indent",
        "label": "Indent",
        "kind": "select",
        "defaultValue": "4",
        "options": [
            {
                "value": "2",
                "label": "2 spaces"
            },
            {
                "value": "4",
                "label": "4 spaces"
            },
            {
                "value": "tab",
                "label": "Tab"
            }
        ]
    },
    {
        "id": "comments",
        "label": "Comments",
        "kind": "select",
        "defaultValue": "true",
        "options": [
            {
                "value": "true",
                "label": "Keep"
            },
            {
                "value": "false",
                "label": "Remove"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: formatCss(text, values) };
}

export function CssFormatterPage() {
    return (
        <LiveTextTool
            name="CSS Formatter"
            description="Beautify CSS with consistent indentation and one declaration per line."
            options={OPTIONS}
            compute={compute}
            filename="css-formatter.txt"
        />
    );
}
