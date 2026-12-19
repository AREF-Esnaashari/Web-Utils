"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { sentenceCounter } from "@/lib/tools/text";

export function SentenceCounterPage() {
    return (
        <TextTool
            name="Sentence Counter"
            description="Sentence Counter transforms pasted text on this device."
            transform={(text, fields) => sentenceCounter(text, fields)}
        />
    );
}
