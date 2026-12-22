"use client";

import { LiveTextTool, type LiveTextResult, type LiveTextOption, isOn } from "@/components/tool-kit/live-text-tool";
import { removeDuplicateLines } from "@/lib/line-tools";

const OPTIONS: LiveTextOption[] = [
    { id: "keep", label: "Keep", kind: "select", defaultValue: "first", options: [
        { value: "first", label: "First occurrence" },
        { value: "last", label: "Last occurrence" },
    ] },
    { id: "caseSensitive", label: "Case sensitive", kind: "checkbox", defaultValue: "true", hint: "Off: \"Apple\" and \"apple\" count as duplicates." },
    { id: "trim", label: "Ignore leading and trailing spaces", kind: "checkbox", defaultValue: "true" },
    { id: "keepEmpty", label: "Keep empty lines", kind: "checkbox", defaultValue: "false" },
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    const result = removeDuplicateLines(text, {
        keep: values.keep === "last" ? "last" : "first",
        caseSensitive: isOn(values, "caseSensitive"),
        trim: isOn(values, "trim"),
        keepEmpty: isOn(values, "keepEmpty"),
    });
    return { kind: "text", text: result.text, note: text ? `Removed ${result.removed} line${result.removed === 1 ? "" : "s"}.` : undefined };
}

export function RemoveDuplicateLinesPage() {
    return (
        <LiveTextTool
            name="Remove Duplicate Lines"
            description="Delete repeated lines and keep the first or last copy, with case and whitespace options."
            options={OPTIONS}
            compute={compute}
            filename="unique-lines.txt"
        />
    );
}
