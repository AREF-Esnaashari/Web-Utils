"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { lineCounter } from "@/lib/tools/text";

export function LineCounterPage() {
    return (
        <TextTool
            name="Line Counter"
            description="Line Counter transforms pasted text on this device."
            transform={(text, fields) => lineCounter(text, fields)}
        />
    );
}
