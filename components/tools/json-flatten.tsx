"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { jsonFlatten } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "separator",
        "label": "Key separator",
        "kind": "text",
        "defaultValue": "."
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: jsonFlatten(text, values) };
}

export function JsonFlattenPage() {
    return (
        <LiveTextTool
            name="JSON Flatten"
            description="Flatten nested JSON into a single level with dotted keys."
            options={OPTIONS}
            compute={compute}
            filename="json-flatten.txt"
        />
    );
}
