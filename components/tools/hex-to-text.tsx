"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { hexToText } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: hexToText(text) };
}

export function HexToTextPage() {
    return (
        <LiveTextTool
            name="Hex To Text"
            description="Decode hexadecimal bytes back to UTF-8 text."
            options={OPTIONS}
            compute={compute}
            filename="hex-to-text.txt"
        />
    );
}
