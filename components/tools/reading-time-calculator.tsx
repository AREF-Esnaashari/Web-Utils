"use client";

import { LiveTextTool, type LiveTextResult, type LiveTextOption } from "@/components/tool-kit/live-text-tool";
import { readingTimeStats } from "@/lib/text-stats";

const OPTIONS: LiveTextOption[] = [
    { id: "wpm", label: "Reading speed (words per minute)", kind: "number", defaultValue: "238", hint: "Average adult silent reading is about 238 wpm." },
    { id: "speakingWpm", label: "Speaking speed (words per minute)", kind: "number", defaultValue: "150", hint: "Typical presentation pace is 130-160 wpm." },
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "stats", rows: readingTimeStats(text, { wpm: Number(values.wpm), speakingWpm: Number(values.speakingWpm) }) };
}

export function ReadingTimeCalculatorPage() {
    return (
        <LiveTextTool
            name="Reading Time Calculator"
            description="Estimate how long text takes to read silently or aloud at a speed you choose."
            options={OPTIONS}
            compute={compute}
            filename="reading-time.txt"
        />
    );
}
