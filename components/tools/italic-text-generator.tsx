"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { italicTextGenerator } from "@/lib/tools/text";

export function ItalicTextGeneratorPage() {
    return (
        <TextTool
            name="Italic Text Generator"
            description="Italic Text Generator builds social or marketing text on this device."
            transform={(text, fields) => italicTextGenerator(text, fields)}
        />
    );
}
