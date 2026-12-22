"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { regexTest } from "@/lib/dev-helpers";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "pattern",
        "label": "Pattern",
        "kind": "text",
        "defaultValue": "\\b\\w+@\\w+\\.\\w+\\b"
    },
    {
        "id": "flags",
        "label": "Flags",
        "kind": "text",
        "defaultValue": "gi"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: regexTest(text, values) };
}

export function RegexTesterPage() {
    return (
        <LiveTextTool
            name="Regex Tester"
            description="Test a regular expression and see every match and capture group."
            options={OPTIONS}
            compute={compute}
            filename="regex-tester.txt"
        />
    );
}
