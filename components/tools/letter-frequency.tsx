"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { letterFrequency } from "@/lib/tools/text";

export function LetterFrequencyPage() {
    return (
        <TextTool
            name="LETTER Frequency"
            description="LETTER Frequency transforms pasted text on this device."
            transform={(text, fields) => letterFrequency(text, fields)}
        />
    );
}
