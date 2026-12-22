"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { jsonToTypescript } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "name",
        "label": "Root type name",
        "kind": "text",
        "defaultValue": "Root"
    },
    {
        "id": "style",
        "label": "Declaration",
        "kind": "select",
        "defaultValue": "interface",
        "options": [
            {
                "value": "interface",
                "label": "interface"
            },
            {
                "value": "type",
                "label": "type alias"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: jsonToTypescript(text, values) };
}

export function JsonToTypescriptPage() {
    return (
        <LiveTextTool
            name="JSON To TypeScript"
            description="Generate TypeScript interfaces from a JSON sample."
            options={OPTIONS}
            compute={compute}
            filename="json-to-typescript.txt"
        />
    );
}
