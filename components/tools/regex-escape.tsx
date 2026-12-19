"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { regexEscape } from "@/lib/tools/developer";

export function RegexEscapePage() {
    return (
        <TextTool
            name="REGEX Escape"
            description="REGEX Escape runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => regexEscape(text, fields)}
        />
    );
}
