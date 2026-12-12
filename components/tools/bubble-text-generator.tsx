"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { bubbleTextGenerator } from "@/lib/tools/text";

export function BubbleTextGeneratorPage() {
    return (
        <TextTool
            name="Bubble Text Generator"
            description="Bubble Text Generator builds social or marketing text on this device."
            transform={(text, fields) => bubbleTextGenerator(text, fields)}
        />
    );
}
