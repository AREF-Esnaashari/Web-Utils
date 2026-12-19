"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { textRepeater } from "@/lib/tools/text";

export function TextRepeaterPage() {
    return (
        <TextTool
            name="Text Repeater"
            description="Text Repeater transforms pasted text on this device."
            fields={[{"id":"a","label":"Times","type":"number","placeholder":"3"}]}
            transform={(text, fields) => textRepeater(text, fields)}
        />
    );
}
