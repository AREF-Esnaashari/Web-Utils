"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { lineBreakFormatter } from "@/lib/tools/text";

export function LineBreakFormatterPage() {
    return (
        <TextTool
            name="Line Break Formatter"
            description="Line Break Formatter builds social or marketing text on this device."
            transform={(text, fields) => lineBreakFormatter(text, fields)}
        />
    );
}
