"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { jsonToXml } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "root",
        "label": "Root element",
        "kind": "text",
        "defaultValue": "root"
    },
    {
        "id": "item",
        "label": "Array item element",
        "kind": "text",
        "defaultValue": "item"
    },
    {
        "id": "indent",
        "label": "Formatting",
        "kind": "select",
        "defaultValue": "pretty",
        "options": [
            {
                "value": "pretty",
                "label": "Indented"
            },
            {
                "value": "none",
                "label": "Compact"
            }
        ]
    },
    {
        "id": "attributes",
        "label": "Treat @keys as attributes",
        "kind": "checkbox",
        "defaultValue": "false"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: jsonToXml(text, values) };
}

export function JsonToXmlPage() {
    return (
        <LiveTextTool
            name="JSON To XML"
            description="Convert JSON to XML."
            options={OPTIONS}
            compute={compute}
            filename="json-to-xml.txt"
        />
    );
}
