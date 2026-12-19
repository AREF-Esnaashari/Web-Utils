"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { pathCase } from "@/lib/tools/text";

export function PathCasePage() {
    return (
        <TextTool
            name="Path Case"
            description="Path Case transforms pasted text on this device."
            transform={(text, fields) => pathCase(text, fields)}
        />
    );
}
