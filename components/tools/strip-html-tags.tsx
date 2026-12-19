"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { stripHtmlTags } from "@/lib/tools/text";

export function StripHtmlTagsPage() {
    return (
        <TextTool
            name="Strip HTML Tags"
            description="Strip HTML Tags transforms pasted text on this device."
            transform={(text, fields) => stripHtmlTags(text, fields)}
        />
    );
}
