"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { docxToMarkdown } from "@/lib/tools/text";

export function DocxToMarkdownPage() {
    return (
        <TextTool
            name="DOCX To Markdown"
            description="DOCX To Markdown transforms pasted text on this device."
            transform={(text, fields) => docxToMarkdown(text, fields)}
        />
    );
}
