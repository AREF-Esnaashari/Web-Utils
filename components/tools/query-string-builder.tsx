"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { buildQueryString } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "base",
        "label": "Base URL (optional)",
        "kind": "text",
        "defaultValue": "",
        "hint": "e.g. https://example.com/search"
    },
    {
        "id": "spaces",
        "label": "Encode spaces as",
        "kind": "select",
        "defaultValue": "plus",
        "options": [
            {
                "value": "plus",
                "label": "+"
            },
            {
                "value": "percent",
                "label": "%20"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: buildQueryString(text, values) };
}

export function QueryStringBuilderPage() {
    return (
        <LiveTextTool
            name="Query String Builder"
            description="Build an encoded query string from key=value lines or JSON."
            options={OPTIONS}
            compute={compute}
            filename="query-string-builder.txt"
        />
    );
}
