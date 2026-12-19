"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { sortLines } from "@/lib/tools/text";

export function SortLinesPage() {
    return (
        <TextTool
            name="Sort Lines"
            description="Sort Lines transforms pasted text on this device."
            transform={(text, fields) => sortLines(text, fields)}
        />
    );
}
