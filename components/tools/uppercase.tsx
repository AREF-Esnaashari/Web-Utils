"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { uppercase } from "@/lib/tools/text";

export function UppercasePage() {
    return (
        <TextTool
            name="Uppercase"
            description="Uppercase transforms pasted text on this device."
            transform={(text, fields) => uppercase(text, fields)}
        />
    );
}
