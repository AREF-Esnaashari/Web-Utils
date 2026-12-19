"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { removeDuplicateLines } from "@/lib/tools/text";

export function RemoveDuplicateLinesPage() {
    return (
        <TextTool
            name="Remove Duplicate Lines"
            description="Remove Duplicate Lines transforms pasted text on this device."
            transform={(text, fields) => removeDuplicateLines(text, fields)}
        />
    );
}
