"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { regexExtract } from "@/lib/dev-helpers";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "pattern",
        "label": "Pattern",
        "kind": "text",
        "defaultValue": "\\d+"
    },
    {
        "id": "flags",
        "label": "Flags",
        "kind": "text",
        "defaultValue": "g"
    },
    {
        "id": "group",
        "label": "Group (number or name, empty = whole match)",
        "kind": "text",
        "defaultValue": ""
    },
    {
        "id": "unique",
        "label": "Unique only",
        "kind": "checkbox",
        "defaultValue": "false"
    },
    {
        "id": "join",
        "label": "Output",
        "kind": "select",
        "defaultValue": "lines",
        "options": [
            {
                "value": "lines",
                "label": "One per line"
            },
            {
                "value": "comma",
                "label": "Comma-separated"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: regexExtract(text, values) };
}

export function RegexMatchExtractorPage() {
    return (
        <LiveTextTool
            name="Regex Match Extractor"
            description="Extract every regex match or capture group from text."
            options={OPTIONS}
            compute={compute}
            filename="regex-match-extractor.txt"
        />
    );
}
