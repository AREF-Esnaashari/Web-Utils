"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { rot13 } from "@/lib/text-tools";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: rot13(text) };
}

export function Rot13Page() {
    return (
        <LiveTextTool
            name="ROT13"
            description="Encode or decode text with the ROT13 letter-rotation cipher."
            options={OPTIONS}
            compute={compute}
            filename="rot13.txt"
        />
    );
}
