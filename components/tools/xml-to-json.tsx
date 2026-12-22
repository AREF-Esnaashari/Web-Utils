"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { xmlToJson } from "@/lib/parsers";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "attrPrefix",
        "label": "Attribute prefix",
        "kind": "text",
        "defaultValue": "@"
    },
    {
        "id": "types",
        "label": "Convert numbers and booleans",
        "kind": "checkbox",
        "defaultValue": "false"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: xmlToJson(text, values) };
}

export function XmlToJsonPage() {
    return (
        <LiveTextTool
            name="XML To JSON"
            description="Convert XML to JSON with attributes and repeated elements handled."
            options={OPTIONS}
            compute={compute}
            filename="xml-to-json.txt"
        />
    );
}
