"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { markdownDiff } from "@/lib/tools/text";

export function MarkdownDiffPage() {
    return (
        <TextTool
            name="Markdown Diff"
            description="Markdown Diff transforms pasted text on this device."
            transform={(text, fields) => markdownDiff(text, fields)}
        />
    );
}
