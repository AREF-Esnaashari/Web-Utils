"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { dotCase } from "@/lib/tools/text";

export function DotCasePage() {
    return (
        <TextTool
            name="Dot Case"
            description="Dot Case transforms pasted text on this device."
            transform={(text, fields) => dotCase(text, fields)}
        />
    );
}
