"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { duplicateWords } from "@/lib/text-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "caseSensitive",
        "label": "Case sensitive",
        "kind": "checkbox",
        "defaultValue": "false"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: duplicateWords(text, values) };
}

export function DuplicateWordFinderPage() {
    return (
        <LiveTextTool
            name="Duplicate Word Finder"
            description="Find repeated words and accidental doubles like 'the the'."
            options={OPTIONS}
            compute={compute}
            filename="duplicate-word-finder.txt"
        />
    );
}
