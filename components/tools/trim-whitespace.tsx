"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { trimWhitespace } from "@/lib/tools/text";

export function TrimWhitespacePage() {
    return (
        <TextTool
            name="Trim Whitespace"
            description="Trim Whitespace transforms pasted text on this device."
            transform={(text, fields) => trimWhitespace(text, fields)}
        />
    );
}
