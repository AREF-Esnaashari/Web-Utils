"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { upsideDownText } from "@/lib/tools/text";

export function UpsideDownTextPage() {
    return (
        <TextTool
            name="Upside Down Text"
            description="Upside Down Text builds social or marketing text on this device."
            transform={(text, fields) => upsideDownText(text, fields)}
        />
    );
}
