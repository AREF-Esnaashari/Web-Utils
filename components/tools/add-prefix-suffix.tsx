"use client";

import { LiveTextTool, type LiveTextResult, type LiveTextOption, isOn } from "@/components/tool-kit/live-text-tool";
import { addPrefixSuffix } from "@/lib/line-tools";

const OPTIONS: LiveTextOption[] = [
    { id: "prefix", label: "Prefix", kind: "text", defaultValue: "", hint: "Added to the start of each line, e.g. \"- \" or a quote." },
    { id: "suffix", label: "Suffix", kind: "text", defaultValue: "", hint: "Added to the end of each line, e.g. \",\"." },
    { id: "skipEmpty", label: "Skip empty lines", kind: "checkbox", defaultValue: "true" },
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return ({ kind: "text", text: addPrefixSuffix(text, { prefix: values.prefix, suffix: values.suffix, skipEmpty: isOn(values, "skipEmpty") }) });
}

export function AddPrefixSuffixPage() {
    return (
        <LiveTextTool
            name="Add Prefix Suffix"
            description="Add text to the start and/or end of every line, such as quotes, commas or bullet marks."
            options={OPTIONS}
            compute={compute}
            filename="prefixed-lines.txt"
        />
    );
}
