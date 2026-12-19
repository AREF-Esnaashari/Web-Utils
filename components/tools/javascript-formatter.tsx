"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { javascriptFormatter } from "@/lib/tools/developer";

export function JavascriptFormatterPage() {
    return (
        <TextTool
            name="Javascript Formatter"
            description="Javascript Formatter runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => javascriptFormatter(text, fields)}
        />
    );
}
