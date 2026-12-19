"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { slugGenerator } from "@/lib/tools/text";

export function SlugGeneratorPage() {
    return (
        <TextTool
            name="Slug Generator"
            description="Slug Generator transforms pasted text on this device."
            transform={(text, fields) => slugGenerator(text, fields)}
        />
    );
}
