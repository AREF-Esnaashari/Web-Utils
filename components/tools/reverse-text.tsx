"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { reverseText } from "@/lib/tools/text";

export function ReverseTextPage() {
    return (
        <TextTool
            name="Reverse Text"
            description="Reverse Text transforms pasted text on this device."
            transform={(text, fields) => reverseText(text, fields)}
        />
    );
}
