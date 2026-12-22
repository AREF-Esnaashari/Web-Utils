"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { minifyCss } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: minifyCss(text) };
}

export function CssMinifierPage() {
    return (
        <LiveTextTool
            name="CSS Minifier"
            description="Minify CSS by removing comments and whitespace."
            options={OPTIONS}
            compute={compute}
            filename="css-minifier.txt"
        />
    );
}
