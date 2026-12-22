"use client";

import { LiveTextTool, type LiveTextResult, type LiveTextOption, isOn } from "@/components/tool-kit/live-text-tool";
import { trimWhitespace, type TrimMode } from "@/lib/line-tools";

const OPTIONS: LiveTextOption[] = [
    { id: "mode", label: "Trim", kind: "select", defaultValue: "both", options: [
        { value: "both", label: "Both ends" },
        { value: "start", label: "Start of line only" },
        { value: "end", label: "End of line only" },
    ] },
    { id: "trimDocument", label: "Drop blank lines at the start and end", kind: "checkbox", defaultValue: "true" },
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return ({ kind: "text", text: trimWhitespace(text, { mode: values.mode as TrimMode, trimDocument: isOn(values, "trimDocument") }) });
}

export function TrimWhitespacePage() {
    return (
        <LiveTextTool
            name="Trim Whitespace"
            description="Remove leading and/or trailing spaces and tabs from every line."
            options={OPTIONS}
            compute={compute}
            filename="trimmed.txt"
        />
    );
}
