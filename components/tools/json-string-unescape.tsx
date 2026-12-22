"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { jsonStringUnescape } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: jsonStringUnescape(text) };
}

export function JsonStringUnescapePage() {
    return (
        <LiveTextTool
            name="JSON String Unescape"
            description="Turn an escaped JSON string back into plain text."
            options={OPTIONS}
            compute={compute}
            filename="json-string-unescape.txt"
        />
    );
}
