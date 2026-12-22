"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { jsonToCsvText } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "flatten",
        "label": "Flatten nested objects (a.b columns)",
        "kind": "checkbox",
        "defaultValue": "true"
    },
    {
        "id": "to",
        "label": "Delimiter",
        "kind": "select",
        "defaultValue": "comma",
        "options": [
            {
                "value": "comma",
                "label": "Comma"
            },
            {
                "value": "semicolon",
                "label": "Semicolon"
            },
            {
                "value": "tab",
                "label": "Tab"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: jsonToCsvText(text, values) };
}

export function JsonToCsvPage() {
    return (
        <LiveTextTool
            name="JSON To CSV"
            description="Convert a JSON array of objects to CSV."
            options={OPTIONS}
            compute={compute}
            filename="json-to-csv.txt"
        />
    );
}
