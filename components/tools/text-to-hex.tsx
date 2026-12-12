"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { textToHex } from "@/lib/tools/developer";

export function TextToHexPage() {
    return (
        <TextTool
            name="Text To HEX"
            description="Text To HEX runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => textToHex(text, fields)}
        />
    );
}
