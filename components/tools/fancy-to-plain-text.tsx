"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { fancyToPlainText } from "@/lib/tools/text";

export function FancyToPlainTextPage() {
    return (
        <TextTool
            name="Fancy To Plain Text"
            description="Fancy To Plain Text builds social or marketing text on this device."
            transform={(text, fields) => fancyToPlainText(text, fields)}
        />
    );
}
