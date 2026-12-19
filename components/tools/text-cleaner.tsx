"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { textCleaner } from "@/lib/tools/text";

export function TextCleanerPage() {
    return (
        <TextTool
            name="Text Cleaner"
            description="Text Cleaner transforms pasted text on this device."
            transform={(text, fields) => textCleaner(text, fields)}
        />
    );
}
