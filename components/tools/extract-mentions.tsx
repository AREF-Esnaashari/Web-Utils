"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { extractMentions } from "@/lib/tools/text";

export function ExtractMentionsPage() {
    return (
        <TextTool
            name="Extract Mentions"
            description="Extract Mentions transforms pasted text on this device."
            transform={(text, fields) => extractMentions(text, fields)}
        />
    );
}
