"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { duplicateWordFinder } from "@/lib/tools/text";

export function DuplicateWordFinderPage() {
    return (
        <TextTool
            name="Duplicate Word Finder"
            description="Duplicate Word Finder transforms pasted text on this device."
            transform={(text, fields) => duplicateWordFinder(text, fields)}
        />
    );
}
