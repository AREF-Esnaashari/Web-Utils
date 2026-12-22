"use client";

import { LiveTextTool, type LiveTextResult, type LiveTextOption, isOn } from "@/components/tool-kit/live-text-tool";
import { reverseLines } from "@/lib/line-tools";

const OPTIONS: LiveTextOption[] = [
    { id: "reverseCharacters", label: "Also reverse characters in each line", kind: "checkbox", defaultValue: "false" },
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return ({ kind: "text", text: reverseLines(text, { reverseCharacters: isOn(values, "reverseCharacters") }) });
}

export function ReverseLinesPage() {
    return (
        <LiveTextTool
            name="Reverse Lines"
            description="Flip the order of lines so the last line comes first, optionally reversing each line's characters too."
            options={OPTIONS}
            compute={compute}
            filename="reversed-lines.txt"
        />
    );
}
