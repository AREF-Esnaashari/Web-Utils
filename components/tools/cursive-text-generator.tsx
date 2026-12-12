"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { cursiveTextGenerator } from "@/lib/tools/text";

export function CursiveTextGeneratorPage() {
    return (
        <TextTool
            name="Cursive Text Generator"
            description="Cursive Text Generator builds social or marketing text on this device."
            transform={(text, fields) => cursiveTextGenerator(text, fields)}
        />
    );
}
