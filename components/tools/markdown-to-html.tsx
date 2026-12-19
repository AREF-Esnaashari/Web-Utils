"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { markdownToHtml } from "@/lib/tools/text";

export function MarkdownToHtmlPage() {
    return (
        <TextTool
            name="Markdown To HTML"
            description="Markdown To HTML transforms pasted text on this device."
            transform={(text, fields) => markdownToHtml(text, fields)}
        />
    );
}
