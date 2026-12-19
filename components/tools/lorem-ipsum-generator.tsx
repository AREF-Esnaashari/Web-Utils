"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { loremIpsumGenerator } from "@/lib/tools/text";

export function LoremIpsumGeneratorPage() {
    return (
        <TextTool
            name="Lorem Ipsum Generator"
            description="Lorem Ipsum Generator transforms pasted text on this device."
            transform={(text, fields) => loremIpsumGenerator(text, fields)}
        />
    );
}
