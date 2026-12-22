"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { visualizeWhitespace } from "@/lib/text-tools";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: visualizeWhitespace(text) };
}

export function WhitespaceVisualizerPage() {
    return (
        <LiveTextTool
            name="Whitespace Visualizer"
            description="Show spaces, tabs, line breaks and invisible characters in text."
            options={OPTIONS}
            compute={compute}
            filename="whitespace-visualizer.txt"
        />
    );
}
