"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { explainRegex } from "@/lib/dev-helpers";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: explainRegex(text) };
}

export function RegexExplainerPage() {
    return (
        <LiveTextTool
            name="Regex Explainer"
            description="Explain a regular expression token by token in plain English."
            options={OPTIONS}
            compute={compute}
            filename="regex-explainer.txt"
        />
    );
}
