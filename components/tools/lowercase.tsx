"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { lowercase } from "@/lib/tools/text";

export function LowercasePage() {
    return (
        <TextTool
            name="Lowercase"
            description="Lowercase transforms pasted text on this device."
            transform={(text, fields) => lowercase(text, fields)}
        />
    );
}
