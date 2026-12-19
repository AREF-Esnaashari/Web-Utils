"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { textToOctal } from "@/lib/tools/developer";

export function TextToOctalPage() {
    return (
        <TextTool
            name="Text To Octal"
            description="Text To Octal runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => textToOctal(text, fields)}
        />
    );
}
