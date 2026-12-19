"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { fancyTextGenerator } from "@/lib/tools/text";

export function FancyTextGeneratorPage() {
    return (
        <TextTool
            name="Fancy Text Generator"
            description="Fancy Text Generator builds social or marketing text on this device."
            transform={(text, fields) => fancyTextGenerator(text, fields)}
        />
    );
}
