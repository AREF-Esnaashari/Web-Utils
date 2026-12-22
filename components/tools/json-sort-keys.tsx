"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { jsonSortKeys } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "order",
        "label": "Order",
        "kind": "select",
        "defaultValue": "asc",
        "options": [
            {
                "value": "asc",
                "label": "A to Z"
            },
            {
                "value": "desc",
                "label": "Z to A"
            }
        ]
    },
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
    },
    {
        "id": "arrays",
        "label": "Also sort array items",
        "kind": "checkbox",
        "defaultValue": "false"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: jsonSortKeys(text, values) };
}

export function JsonSortKeysPage() {
    return (
        <LiveTextTool
            name="JSON Sort Keys"
            description="Sort the keys of JSON objects alphabetically, at every level."
            options={OPTIONS}
            compute={compute}
            filename="json-sort-keys.txt"
        />
    );
}
