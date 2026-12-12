"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { lineNumbers } from "@/lib/tools/text";

export function LineNumbersPage() {
    return (
        <TextTool
            name="Line Numbers"
            description="Line Numbers transforms pasted text on this device."
            transform={(text, fields) => lineNumbers(text, fields)}
        />
    );
}
