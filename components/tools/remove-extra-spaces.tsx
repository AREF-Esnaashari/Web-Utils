"use client";

import { LiveTextTool, type LiveTextResult, type LiveTextOption, isOn } from "@/components/tool-kit/live-text-tool";
import { removeExtraSpaces } from "@/lib/line-tools";

const OPTIONS: LiveTextOption[] = [
    { id: "tabs", label: "Also replace tabs and non-breaking spaces", kind: "checkbox", defaultValue: "true" },
    { id: "trimLines", label: "Trim each line", kind: "checkbox", defaultValue: "true" },
    { id: "spaceAfterPunctuation", label: "Remove spaces before punctuation", kind: "checkbox", defaultValue: "false" },
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return ({ kind: "text", text: removeExtraSpaces(text, {
        tabs: isOn(values, "tabs"),
        trimLines: isOn(values, "trimLines"),
        spaceAfterPunctuation: isOn(values, "spaceAfterPunctuation"),
    }) });
}

export function RemoveExtraSpacesPage() {
    return (
        <LiveTextTool
            name="Remove Extra Spaces"
            description="Collapse repeated spaces into one, keeping your line breaks intact."
            options={OPTIONS}
            compute={compute}
            filename="clean-spaces.txt"
        />
    );
}
