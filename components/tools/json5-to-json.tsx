"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { json5ToJson } from "@/lib/parsers";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "indent",
        "label": "Indent",
        "kind": "select",
        "defaultValue": "2",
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
            },
            {
                "value": "0",
                "label": "Minified"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: json5ToJson(text, values) };
}

export function Json5ToJsonPage() {
    return (
        <LiveTextTool
            name="JSON5 To JSON"
            description="Convert JSON5 (comments, trailing commas, single quotes) to strict JSON."
            options={OPTIONS}
            compute={compute}
            filename="json5-to-json.txt"
        />
    );
}
