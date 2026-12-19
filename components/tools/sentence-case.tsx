"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { sentenceCase } from "@/lib/tools/text";

export function SentenceCasePage() {
    return (
        <TextTool
            name="Sentence Case"
            description="Sentence Case transforms pasted text on this device."
            transform={(text, fields) => sentenceCase(text, fields)}
        />
    );
}
