"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { parseQueryString } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: parseQueryString(text) };
}

export function QueryStringParserPage() {
    return (
        <LiveTextTool
            name="Query String Parser"
            description="Parse a URL or query string into readable JSON."
            options={OPTIONS}
            compute={compute}
            filename="query-string-parser.txt"
        />
    );
}
