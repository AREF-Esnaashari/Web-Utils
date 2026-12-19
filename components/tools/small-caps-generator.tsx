"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { smallCapsGenerator } from "@/lib/tools/text";

export function SmallCapsGeneratorPage() {
    return (
        <TextTool
            name="Small Caps Generator"
            description="Small Caps Generator builds social or marketing text on this device."
            transform={(text, fields) => smallCapsGenerator(text, fields)}
        />
    );
}
