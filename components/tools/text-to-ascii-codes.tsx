"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { textToAsciiCodes } from "@/lib/tools/developer";

export function TextToAsciiCodesPage() {
    return (
        <TextTool
            name="Text To ASCII Codes"
            description="Text To ASCII Codes runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => textToAsciiCodes(text, fields)}
        />
    );
}
