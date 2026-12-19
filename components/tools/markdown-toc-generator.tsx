"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { markdownTocGenerator } from "@/lib/tools/text";

export function MarkdownTocGeneratorPage() {
    return (
        <TextTool
            name="Markdown Toc Generator"
            description="Markdown Toc Generator transforms pasted text on this device."
            transform={(text, fields) => markdownTocGenerator(text, fields)}
        />
    );
}
