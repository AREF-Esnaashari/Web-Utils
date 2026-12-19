"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { richTextToMarkdown } from "@/lib/tools/text";

export function RichTextToMarkdownPage() {
    return (
        <TextTool
            name="Rich Text To Markdown"
            description="Rich Text To Markdown transforms pasted text on this device."
            transform={(text, fields) => richTextToMarkdown(text, fields)}
        />
    );
}
