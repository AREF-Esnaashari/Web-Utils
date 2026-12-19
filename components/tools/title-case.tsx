"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { titleCase } from "@/lib/tools/text";

export function TitleCasePage() {
    return (
        <TextTool
            name="Title Case"
            description="Title Case transforms pasted text on this device."
            transform={(text, fields) => titleCase(text, fields)}
        />
    );
}
