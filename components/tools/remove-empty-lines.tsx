"use client";

import { LiveTextTool, type LiveTextResult, type LiveTextOption, isOn } from "@/components/tool-kit/live-text-tool";
import { removeEmptyLines } from "@/lib/line-tools";

const OPTIONS: LiveTextOption[] = [
    { id: "whitespaceOnly", label: "Treat whitespace-only lines as empty", kind: "checkbox", defaultValue: "true" },
    { id: "collapse", label: "Keep single blank lines between paragraphs", kind: "checkbox", defaultValue: "false", hint: "Collapses runs of blank lines into one instead of removing all." },
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    const result = removeEmptyLines(text, { whitespaceOnly: isOn(values, "whitespaceOnly"), collapse: isOn(values, "collapse") });
    return { kind: "text", text: result.text, note: text ? `Removed ${result.removed} line${result.removed === 1 ? "" : "s"}.` : undefined };
}

export function RemoveEmptyLinesPage() {
    return (
        <LiveTextTool
            name="Remove Empty Lines"
            description="Strip blank lines from text, or collapse runs of blank lines into one."
            options={OPTIONS}
            compute={compute}
            filename="no-empty-lines.txt"
        />
    );
}
