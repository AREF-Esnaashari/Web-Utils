"use client";

import { LiveTextTool, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { sentenceStats } from "@/lib/text-stats";

function compute(text: string): LiveTextResult {
    return ({ kind: "stats", rows: sentenceStats(text) });
}

export function SentenceCounterPage() {
    return (
        <LiveTextTool
            name="Sentence Counter"
            description="Count sentences and see average, longest and shortest sentence length."
            compute={compute}
            filename="sentence-count.txt"
        />
    );
}
