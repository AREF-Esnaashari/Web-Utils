"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { upsideDownText } from "@/lib/text-styles";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: upsideDownText(text) };
}

export function UpsideDownTextPage() {
    return (
        <LiveTextTool
            name="Upside Down Text"
            description="Flip text upside down: ʇxǝʇ uʍop ǝpısdn."
            options={OPTIONS}
            compute={compute}
            filename="upside-down-text.txt"
        />
    );
}
