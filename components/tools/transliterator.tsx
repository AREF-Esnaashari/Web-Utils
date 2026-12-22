"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { transliterate } from "@/lib/misc-calc";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: transliterate(text) };
}

export function TransliteratorPage() {
    return (
        <LiveTextTool
            name="Transliterator"
            description="Transliterate Cyrillic and Greek text to Latin letters."
            options={OPTIONS}
            compute={compute}
            filename="transliterator.txt"
        />
    );
}
