"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { escapeRegex } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "perLine",
        "label": "Escape each line separately",
        "kind": "checkbox",
        "defaultValue": "false"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: escapeRegex(text, values) };
}

export function RegexEscapePage() {
    return (
        <LiveTextTool
            name="Regex Escape"
            description="Escape special characters so text matches literally in a regular expression."
            options={OPTIONS}
            compute={compute}
            filename="regex-escape.txt"
        />
    );
}
