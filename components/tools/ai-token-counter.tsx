"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { estimateTokens } from "@/lib/dev-helpers";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "stats", rows: estimateTokens(text) };
}

export function AiTokenCounterPage() {
    return (
        <LiveTextTool
            name="AI Token Counter"
            description="Estimate how many LLM tokens a text uses."
            options={OPTIONS}
            compute={compute}
            filename="ai-token-counter.txt"
        />
    );
}
