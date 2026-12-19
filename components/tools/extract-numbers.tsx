"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { extractNumbers } from "@/lib/tools/text";

export function ExtractNumbersPage() {
    return (
        <TextTool
            name="Extract Numbers"
            description="Extract Numbers transforms pasted text on this device."
            transform={(text, fields) => extractNumbers(text, fields)}
        />
    );
}
