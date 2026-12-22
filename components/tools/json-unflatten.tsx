"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { jsonUnflatten } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "separator",
        "label": "Key separator",
        "kind": "text",
        "defaultValue": "."
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: jsonUnflatten(text, values) };
}

export function JsonUnflattenPage() {
    return (
        <LiveTextTool
            name="JSON Unflatten"
            description="Rebuild nested JSON from dotted keys like a.b.c."
            options={OPTIONS}
            compute={compute}
            filename="json-unflatten.txt"
        />
    );
}
