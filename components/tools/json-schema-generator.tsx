"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { jsonSchema } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "title",
        "label": "Schema title",
        "kind": "text",
        "defaultValue": "Root"
    },
    {
        "id": "required",
        "label": "Required keys",
        "kind": "select",
        "defaultValue": "true",
        "options": [
            {
                "value": "true",
                "label": "Mark all keys required"
            },
            {
                "value": "false",
                "label": "Leave optional"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: jsonSchema(text, values) };
}

export function JsonSchemaGeneratorPage() {
    return (
        <LiveTextTool
            name="JSON Schema Generator"
            description="Generate a JSON Schema (draft 2020-12) from sample JSON."
            options={OPTIONS}
            compute={compute}
            filename="json-schema-generator.txt"
        />
    );
}
