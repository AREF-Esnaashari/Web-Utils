"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { unicodeNormalizer } from "@/lib/tools/text";

export function UnicodeNormalizerPage() {
    return (
        <TextTool
            name="Unicode Normalizer"
            description="Unicode Normalizer transforms pasted text on this device."
            transform={(text, fields) => unicodeNormalizer(text, fields)}
        />
    );
}
