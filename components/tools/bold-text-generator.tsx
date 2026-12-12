"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { boldTextGenerator } from "@/lib/tools/text";

export function BoldTextGeneratorPage() {
    return (
        <TextTool
            name="Bold Text Generator"
            description="Bold Text Generator builds social or marketing text on this device."
            transform={(text, fields) => boldTextGenerator(text, fields)}
        />
    );
}
