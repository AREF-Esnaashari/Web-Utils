"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { transliterator } from "@/lib/tools/text";

export function TransliteratorPage() {
    return (
        <TextTool
            name="Transliterator"
            description="Transliterator transforms pasted text on this device."
            transform={(text, fields) => transliterator(text, fields)}
        />
    );
}
