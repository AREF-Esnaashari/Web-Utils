"use client";

import { LiveTextTool, type LiveTextResult, type LiveTextOption, isOn } from "@/components/tool-kit/live-text-tool";
import { addLineNumbers } from "@/lib/line-tools";

const OPTIONS: LiveTextOption[] = [
    { id: "start", label: "Start at", kind: "number", defaultValue: "1" },
    { id: "step", label: "Step", kind: "number", defaultValue: "1" },
    { id: "separator", label: "Separator", kind: "select", defaultValue: ". ", options: [
        { value: ". ", label: "1. (dot)" },
        { value: ") ", label: "1) (parenthesis)" },
        { value: ": ", label: "1: (colon)" },
        { value: " - ", label: "1 - (dash)" },
        { value: "\t", label: "Tab" },
        { value: " ", label: "Space" },
    ] },
    { id: "pad", label: "Pad numbers to equal width", kind: "checkbox", defaultValue: "false" },
    { id: "skipEmpty", label: "Skip empty lines", kind: "checkbox", defaultValue: "false" },
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    const start = values.start.trim() === "" ? 1 : Number(values.start);
    const step = values.step.trim() === "" ? 1 : Number(values.step);
    if (!Number.isInteger(start)) throw new Error("Start must be a whole number.");
    if (!Number.isInteger(step) || step === 0) throw new Error("Step must be a non-zero whole number.");
    return { kind: "text", text: addLineNumbers(text, { start, step, separator: values.separator, pad: isOn(values, "pad"), skipEmpty: isOn(values, "skipEmpty") }) };
}

export function LineNumbersPage() {
    return (
        <LiveTextTool
            name="Line Numbers"
            description="Add line numbers to text with a custom start, step, separator and padding."
            options={OPTIONS}
            compute={compute}
            filename="numbered-lines.txt"
        />
    );
}
