"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { pascalCase } from "@/lib/tools/text";

export function PascalCasePage() {
    return (
        <TextTool
            name="Pascal Case"
            description="Pascal Case transforms pasted text on this device."
            transform={(text, fields) => pascalCase(text, fields)}
        />
    );
}
