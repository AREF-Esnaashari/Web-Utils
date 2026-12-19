"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { repeatedPhraseFinder } from "@/lib/tools/text";

export function RepeatedPhraseFinderPage() {
    return (
        <TextTool
            name="Repeated Phrase Finder"
            description="Repeated Phrase Finder transforms pasted text on this device."
            transform={(text, fields) => repeatedPhraseFinder(text, fields)}
        />
    );
}
