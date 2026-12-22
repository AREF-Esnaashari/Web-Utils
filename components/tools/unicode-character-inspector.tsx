"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { inspectCharacters } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: inspectCharacters(text) };
}

export function UnicodeCharacterInspectorPage() {
    return (
        <LiveTextTool
            name="Unicode Character Inspector"
            description="Inspect each character's code point, UTF-8 and UTF-16 bytes and category."
            options={OPTIONS}
            compute={compute}
            filename="unicode-character-inspector.txt"
        />
    );
}
