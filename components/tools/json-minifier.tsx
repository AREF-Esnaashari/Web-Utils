"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { jsonMinify } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: jsonMinify(text) };
}

export function JsonMinifierPage() {
    return (
        <LiveTextTool
            name="JSON Minifier"
            description="Minify JSON by removing all whitespace."
            options={OPTIONS}
            compute={compute}
            filename="json-minifier.txt"
        />
    );
}
