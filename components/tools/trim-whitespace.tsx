"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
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
