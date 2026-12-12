"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { textDiff } from "@/lib/tools/text";

export function TextDiffPage() {
    return (
        <TextTool
            name="Text Diff"
            description="Text Diff transforms pasted text on this device."
            transform={(text, fields) => textDiff(text, fields)}
        />
    );
}
