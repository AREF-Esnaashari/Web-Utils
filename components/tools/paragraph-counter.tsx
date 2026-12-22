"use client";

import { LiveTextTool, type LiveTextResult, type LiveTextOption, isOn } from "@/components/tool-kit/live-text-tool";
import { paragraphStats } from "@/lib/text-stats";

const OPTIONS: LiveTextOption[] = [
    { id: "single", label: "Count every line break as a new paragraph", kind: "checkbox", defaultValue: "false" },
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return ({ kind: "stats", rows: paragraphStats(text, { singleLineBreaks: isOn(values, "single") }) });
}

export function ParagraphCounterPage() {
    return (
        <LiveTextTool
            name="Paragraph Counter"
            description="Count paragraphs separated by blank lines or single line breaks, with words per paragraph."
            options={OPTIONS}
            compute={compute}
            filename="paragraph-count.txt"
        />
    );
}
