"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { rot13 } from "@/lib/tools/text";

export function Rot13Page() {
    return (
        <TextTool
            name="Rot13"
            description="Rot13 transforms pasted text on this device."
            transform={(text, fields) => rot13(text, fields)}
        />
    );
}
