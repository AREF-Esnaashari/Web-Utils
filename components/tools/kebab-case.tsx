"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { kebabCase } from "@/lib/tools/text";

export function KebabCasePage() {
    return (
        <TextTool
            name="Kebab Case"
            description="Kebab Case transforms pasted text on this device."
            transform={(text, fields) => kebabCase(text, fields)}
        />
    );
}
