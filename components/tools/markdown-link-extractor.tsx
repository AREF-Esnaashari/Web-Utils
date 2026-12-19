"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { markdownLinkExtractor } from "@/lib/tools/text";

export function MarkdownLinkExtractorPage() {
    return (
        <TextTool
            name="Markdown Link Extractor"
            description="Markdown Link Extractor transforms pasted text on this device."
            transform={(text, fields) => markdownLinkExtractor(text, fields)}
        />
    );
}
