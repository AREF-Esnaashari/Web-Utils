"use client";

import { LiveTextTool, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { lineStats } from "@/lib/text-stats";

function compute(text: string): LiveTextResult {
    return ({ kind: "stats", rows: lineStats(text) });
}

export function LineCounterPage() {
    return (
        <LiveTextTool
            name="Line Counter"
            description="Count total, non-empty, empty and unique lines, plus line lengths."
            compute={compute}
            filename="line-count.txt"
        />
    );
}
