"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { minifyHtml } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "comments",
        "label": "Comments",
        "kind": "select",
        "defaultValue": "true",
        "options": [
            {
                "value": "true",
                "label": "Remove"
            },
            {
                "value": "false",
                "label": "Keep"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: minifyHtml(text, values) };
}

export function HtmlMinifierPage() {
    return (
        <LiveTextTool
            name="HTML Minifier"
            description="Minify HTML by removing comments and whitespace between tags."
            options={OPTIONS}
            compute={compute}
            filename="html-minifier.txt"
        />
    );
}
