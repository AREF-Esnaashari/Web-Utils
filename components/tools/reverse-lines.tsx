"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { reverseLines } from "@/lib/tools/text";

export function ReverseLinesPage() {
    return (
        <TextTool
            name="Reverse Lines"
            description="Reverse Lines transforms pasted text on this device."
            transform={(text, fields) => reverseLines(text, fields)}
        />
    );
}
