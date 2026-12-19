"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { htmlToMarkdown } from "@/lib/tools/text";

export function HtmlToMarkdownPage() {
    return (
        <TextTool
            name="HTML To Markdown"
            description="HTML To Markdown transforms pasted text on this device."
            transform={(text, fields) => htmlToMarkdown(text, fields)}
        />
    );
}
