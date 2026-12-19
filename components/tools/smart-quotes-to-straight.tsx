"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { smartQuotesToStraight } from "@/lib/tools/text";

export function SmartQuotesToStraightPage() {
    return (
        <TextTool
            name="Smart Quotes To Straight"
            description="Smart Quotes To Straight transforms pasted text on this device."
            transform={(text, fields) => smartQuotesToStraight(text, fields)}
        />
    );
}
