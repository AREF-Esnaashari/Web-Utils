"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { smallCapsText } from "@/lib/text-styles";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: smallCapsText(text) };
}

export function SmallCapsGeneratorPage() {
    return (
        <LiveTextTool
            name="Small Caps Generator"
            description="Convert text to sᴍᴀʟʟ ᴄᴀᴘs Unicode letters."
            options={OPTIONS}
            compute={compute}
            filename="small-caps-generator.txt"
        />
    );
}
