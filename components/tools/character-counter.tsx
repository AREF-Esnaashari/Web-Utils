"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { characterCounter } from "@/lib/tools/text";

export function CharacterCounterPage() {
    return (
        <TextTool
            name="Character Counter"
            description="Character Counter transforms pasted text on this device."
            transform={(text, fields) => characterCounter(text, fields)}
        />
    );
}
