"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { markdownFormatter } from "@/lib/tools/text";

export function MarkdownFormatterPage() {
    return (
        <TextTool
            name="Markdown Formatter"
            description="Markdown Formatter transforms pasted text on this device."
            transform={(text, fields) => markdownFormatter(text, fields)}
        />
    );
}
