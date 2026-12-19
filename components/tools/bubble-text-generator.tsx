"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { BUBBLE_TEXT_STYLES } from "@/lib/bubble-text";
import { bubbleTextGenerator } from "@/lib/tools/text";

export function BubbleTextGeneratorPage() {
    return (
        <TextTool
            name="Bubble Text Generator"
            description="Turn letters and digits into circled bubble characters on this device."
            fields={[
                {
                    id: "style",
                    label: "Style",
                    type: "select",
                    options: [...BUBBLE_TEXT_STYLES],
                },
            ]}
            transform={(text, fields) => bubbleTextGenerator(text, fields)}
        />
    );
}
