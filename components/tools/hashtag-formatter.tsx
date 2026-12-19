"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { hashtagFormatter } from "@/lib/tools/text";

export function HashtagFormatterPage() {
    return (
        <TextTool
            name="Hashtag Formatter"
            description="Hashtag Formatter builds social or marketing text on this device."
            transform={(text, fields) => hashtagFormatter(text, fields)}
        />
    );
}
