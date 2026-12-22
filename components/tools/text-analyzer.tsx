"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { analyzeText } from "@/lib/text-tools";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "stats", rows: analyzeText(text) };
}

export function TextAnalyzerPage() {
    return (
        <LiveTextTool
            name="Text Analyzer"
            description="Count words, sentences, paragraphs and unique words, with reading time."
            options={OPTIONS}
            compute={compute}
            filename="text-analyzer.txt"
        />
    );
}
