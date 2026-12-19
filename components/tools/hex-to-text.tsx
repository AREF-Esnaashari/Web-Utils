"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { hexToText } from "@/lib/tools/developer";

export function HexToTextPage() {
    return (
        <TextTool
            name="HEX To Text"
            description="HEX To Text runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => hexToText(text, fields)}
        />
    );
}
