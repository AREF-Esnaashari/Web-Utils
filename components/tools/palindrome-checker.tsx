"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { checkPalindromes } from "@/lib/text-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "strict",
        "label": "Strict (keep case, spaces and punctuation)",
        "kind": "checkbox",
        "defaultValue": "false"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: checkPalindromes(text, values) };
}

export function PalindromeCheckerPage() {
    return (
        <LiveTextTool
            name="Palindrome Checker"
            description="Check whether words or phrases read the same backwards."
            options={OPTIONS}
            compute={compute}
            filename="palindrome-checker.txt"
        />
    );
}
