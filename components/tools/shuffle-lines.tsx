"use client";

import { LiveTextTool, type LiveTextResult, type LiveTextOption, isOn } from "@/components/tool-kit/live-text-tool";
import { shuffleLines } from "@/lib/line-tools";

const OPTIONS: LiveTextOption[] = [
    { id: "ignoreEmpty", label: "Remove empty lines", kind: "checkbox", defaultValue: "true" },
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return ({ kind: "text", text: shuffleLines(text, { ignoreEmpty: isOn(values, "ignoreEmpty") }) });
}

export function ShuffleLinesPage() {
    return (
        <LiveTextTool
            name="Shuffle Lines"
            description="Randomly reorder lines with an unbiased Fisher-Yates shuffle."
            options={OPTIONS}
            compute={compute}
            filename="shuffled-lines.txt"
            extraActions={(refresh) => (
                <button
                    type="button"
                    onClick={refresh}
                    className="rounded-md border px-3 py-1.5 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    Shuffle again
                </button>
            )}
        />
    );
}
