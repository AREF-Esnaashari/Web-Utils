"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { captionFormatter } from "@/lib/tools/text";

export function CaptionFormatterPage() {
    return (
        <TextTool
            name="Caption Formatter"
            description="Caption Formatter builds social or marketing text on this device."
            transform={(text, fields) => captionFormatter(text, fields)}
        />
    );
}
