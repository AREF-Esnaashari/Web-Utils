"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { removeEmptyLines } from "@/lib/tools/text";

export function RemoveEmptyLinesPage() {
    return (
        <TextTool
            name="Remove Empty Lines"
            description="Remove Empty Lines transforms pasted text on this device."
            transform={(text, fields) => removeEmptyLines(text, fields)}
        />
    );
}
