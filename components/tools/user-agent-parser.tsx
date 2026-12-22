"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { parseUserAgent } from "@/lib/dev-helpers";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "stats", rows: parseUserAgent(text) };
}

export function UserAgentParserPage() {
    return (
        <LiveTextTool
            name="User Agent Parser"
            description="Parse a user agent string into browser, OS, device and engine."
            options={OPTIONS}
            compute={compute}
            filename="user-agent-parser.txt"
        />
    );
}
