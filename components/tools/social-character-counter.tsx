"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { socialCharacterCounter } from "@/lib/tools/text";

export function SocialCharacterCounterPage() {
    return (
        <TextTool
            name="Social Character Counter"
            description="Social Character Counter builds social or marketing text on this device."
            transform={(text, fields) => socialCharacterCounter(text, fields)}
        />
    );
}
