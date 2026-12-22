"use client";

import { LiveTextTool, type LiveTextResult, type LiveTextOption, isOn } from "@/components/tool-kit/live-text-tool";
import { sortLines, type SortMode } from "@/lib/line-tools";

const OPTIONS: LiveTextOption[] = [
    { id: "mode", label: "Sort by", kind: "select", defaultValue: "alphabetical", options: [
        { value: "alphabetical", label: "Alphabetical (A-Z)" },
        { value: "natural", label: "Natural (item2 before item10)" },
        { value: "numeric", label: "Numeric (leading number)" },
        { value: "length", label: "Line length" },
    ] },
    { id: "descending", label: "Reverse order (Z-A, largest first)", kind: "checkbox", defaultValue: "false" },
    { id: "caseSensitive", label: "Case sensitive", kind: "checkbox", defaultValue: "false" },
    { id: "ignoreEmpty", label: "Remove empty lines", kind: "checkbox", defaultValue: "false" },
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return ({ kind: "text", text: sortLines(text, {
        mode: values.mode as SortMode,
        descending: isOn(values, "descending"),
        caseSensitive: isOn(values, "caseSensitive"),
        ignoreEmpty: isOn(values, "ignoreEmpty"),
    }) });
}

export function SortLinesPage() {
    return (
        <LiveTextTool
            name="Sort Lines"
            description="Sort lines alphabetically, naturally, numerically or by length, ascending or descending."
            options={OPTIONS}
            compute={compute}
            filename="sorted-lines.txt"
        />
    );
}
