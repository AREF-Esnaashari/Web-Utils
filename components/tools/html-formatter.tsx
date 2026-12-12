"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { htmlFormatter } from "@/lib/tools/developer";

export function HtmlFormatterPage() {
    return (
        <TextTool
            name="HTML Formatter"
            description="HTML Formatter runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => htmlFormatter(text, fields)}
        />
    );
}
