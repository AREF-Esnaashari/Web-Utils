"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { regexSplit } from "@/lib/dev-helpers";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "pattern",
        "label": "Split on",
        "kind": "text",
        "defaultValue": "[,;]\\s*"
    },
    {
        "id": "flags",
        "label": "Flags",
        "kind": "text",
        "defaultValue": ""
    },
    {
        "id": "trim",
        "label": "Trim parts",
        "kind": "checkbox",
        "defaultValue": "true"
    },
    {
        "id": "empty",
        "label": "Drop empty parts",
        "kind": "checkbox",
        "defaultValue": "true"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: regexSplit(text, values) };
}

export function RegexSplitterPage() {
    return (
        <LiveTextTool
            name="Regex Splitter"
            description="Split text wherever a regular expression matches."
            options={OPTIONS}
            compute={compute}
            filename="regex-splitter.txt"
        />
    );
}
