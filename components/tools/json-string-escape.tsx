"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { jsonStringEscape } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "quotes",
        "label": "Wrap in double quotes",
        "kind": "checkbox",
        "defaultValue": "false"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: jsonStringEscape(text, values) };
}

export function JsonStringEscapePage() {
    return (
        <LiveTextTool
            name="JSON String Escape"
            description="Escape text so it can be placed inside a JSON string."
            options={OPTIONS}
            compute={compute}
            filename="json-string-escape.txt"
        />
    );
}
