"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { strikethroughText } from "@/lib/tools/text";

export function StrikethroughTextPage() {
    return (
        <TextTool
            name="Strikethrough Text"
            description="Strikethrough Text builds social or marketing text on this device."
            transform={(text, fields) => strikethroughText(text, fields)}
        />
    );
}
