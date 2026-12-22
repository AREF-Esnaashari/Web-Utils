"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { wordWrap } from "@/lib/text-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "width",
        "label": "Line width",
        "kind": "number",
        "defaultValue": "80"
    },
    {
        "id": "breakLong",
        "label": "Break words longer than the width",
        "kind": "checkbox",
        "defaultValue": "false"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: wordWrap(text, values) };
}

export function WordWrapPage() {
    return (
        <LiveTextTool
            name="Word Wrap"
            description="Wrap long lines at a chosen width without splitting words."
            options={OPTIONS}
            compute={compute}
            filename="word-wrap.txt"
        />
    );
}
