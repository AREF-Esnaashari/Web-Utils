"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { repeatedPhrases } from "@/lib/text-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "size",
        "label": "Words per phrase",
        "kind": "number",
        "defaultValue": "3"
    },
    {
        "id": "min",
        "label": "Minimum count",
        "kind": "number",
        "defaultValue": "2"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: repeatedPhrases(text, values) };
}

export function RepeatedPhraseFinderPage() {
    return (
        <LiveTextTool
            name="Repeated Phrase Finder"
            description="Find word sequences that repeat in your text."
            options={OPTIONS}
            compute={compute}
            filename="repeated-phrase-finder.txt"
        />
    );
}
