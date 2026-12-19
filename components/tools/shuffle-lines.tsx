"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { shuffleLines } from "@/lib/tools/text";

export function ShuffleLinesPage() {
    return (
        <TextTool
            name="Shuffle Lines"
            description="Shuffle Lines transforms pasted text on this device."
            transform={(text, fields) => shuffleLines(text, fields)}
        />
    );
}
