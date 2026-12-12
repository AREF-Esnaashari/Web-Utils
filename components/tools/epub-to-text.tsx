"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { epubToText } from "@/lib/tools/text";

export function EpubToTextPage() {
    return (
        <TextTool
            name="EPUB To Text"
            description="EPUB To Text transforms pasted text on this device."
            transform={(text, fields) => epubToText(text, fields)}
        />
    );
}
