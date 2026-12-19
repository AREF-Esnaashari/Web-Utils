"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { wordCloudGenerator } from "@/lib/tools/text";

export function WordCloudGeneratorPage() {
    return (
        <TextTool
            name="Word Cloud Generator"
            description="Word Cloud Generator transforms pasted text on this device."
            transform={(text, fields) => wordCloudGenerator(text, fields)}
        />
    );
}
