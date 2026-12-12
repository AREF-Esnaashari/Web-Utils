"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { markdownTableGenerator } from "@/lib/tools/text";

export function MarkdownTableGeneratorPage() {
    return (
        <TextTool
            name="Markdown Table Generator"
            description="Markdown Table Generator transforms pasted text on this device."
            transform={(text, fields) => markdownTableGenerator(text, fields)}
        />
    );
}
