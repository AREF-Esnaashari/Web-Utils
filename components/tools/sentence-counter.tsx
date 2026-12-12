"use client";

import { TextTool } from "@/components/tools/_text-tool";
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
