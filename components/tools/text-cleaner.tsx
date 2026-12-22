"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { cleanText } from "@/lib/text-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "trim",
        "label": "Trim each line",
        "kind": "checkbox",
        "defaultValue": "true"
    },
    {
        "id": "spaces",
        "label": "Collapse repeated spaces",
        "kind": "checkbox",
        "defaultValue": "true"
    },
    {
        "id": "empty",
        "label": "Remove empty lines",
        "kind": "checkbox",
        "defaultValue": "true"
    },
    {
        "id": "invisible",
        "label": "Remove invisible and control characters",
        "kind": "checkbox",
        "defaultValue": "true"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: cleanText(text, values) };
}

export function TextCleanerPage() {
    return (
        <LiveTextTool
            name="Text Cleaner"
            description="Trim lines, collapse spaces, drop empty lines and remove invisible characters."
            options={OPTIONS}
            compute={compute}
            filename="text-cleaner.txt"
        />
    );
}
