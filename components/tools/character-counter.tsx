"use client";

import { LiveTextTool, type LiveTextResult, type LiveTextOption } from "@/components/tool-kit/live-text-tool";
import { characterStats } from "@/lib/text-stats";

const OPTIONS: LiveTextOption[] = [
    { id: "limit", label: "Character limit (optional)", kind: "number", defaultValue: "", hint: "e.g. 280 for a post or 160 for a meta description." },
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    const raw = values.limit.trim();
    const limit = raw === "" ? undefined : Number(raw);
    if (limit !== undefined && (!Number.isInteger(limit) || limit <= 0)) throw new Error("Character limit must be a positive whole number.");
    return { kind: "stats", rows: characterStats(text, { limit }) };
}

export function CharacterCounterPage() {
    return (
        <LiveTextTool
            name="Character Counter"
            description="Count characters with and without spaces, plus letters, digits, words and bytes, against an optional limit."
            options={OPTIONS}
            compute={compute}
            filename="character-count.txt"
        />
    );
}
