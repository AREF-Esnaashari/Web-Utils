"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { youtubeChaptersFormatter } from "@/lib/tools/text";

export function YoutubeChaptersFormatterPage() {
    return (
        <TextTool
            name="Youtube Chapters Formatter"
            description="Youtube Chapters Formatter builds social or marketing text on this device."
            transform={(text, fields) => youtubeChaptersFormatter(text, fields)}
        />
    );
}
