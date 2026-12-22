"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { detectHomoglyphs } from "@/lib/security-text-tools";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: detectHomoglyphs(text) };
}

export function HomoglyphDetectorPage() {
    return (
        <LiveTextTool
            name="Homoglyph Detector"
            description="Find look-alike Unicode characters and mixed scripts used in spoofing."
            options={OPTIONS}
            compute={compute}
            filename="homoglyph-detector.txt"
        />
    );
}
