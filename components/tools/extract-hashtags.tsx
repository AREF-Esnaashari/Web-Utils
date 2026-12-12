"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { extractHashtags } from "@/lib/tools/text";

export function ExtractHashtagsPage() {
    return (
        <TextTool
            name="Extract Hashtags"
            description="Extract Hashtags transforms pasted text on this device."
            transform={(text, fields) => extractHashtags(text, fields)}
        />
    );
}
