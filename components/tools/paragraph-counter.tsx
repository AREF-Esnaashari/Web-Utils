"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { paragraphCounter } from "@/lib/tools/text";

export function ParagraphCounterPage() {
    return (
        <TextTool
            name="Paragraph Counter"
            description="Paragraph Counter transforms pasted text on this device."
            transform={(text, fields) => paragraphCounter(text, fields)}
        />
    );
}
