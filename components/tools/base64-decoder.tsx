"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { base64Decode } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: base64Decode(text) };
}

export function Base64DecoderPage() {
    return (
        <LiveTextTool
            name="Base64 Decoder"
            description="Decode Base64 or Base64URL to text."
            options={OPTIONS}
            compute={compute}
            filename="base64-decoder.txt"
        />
    );
}
