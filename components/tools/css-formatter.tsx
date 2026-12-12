"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { cssFormatter } from "@/lib/tools/developer";

export function CssFormatterPage() {
    return (
        <TextTool
            name="CSS Formatter"
            description="CSS Formatter runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => cssFormatter(text, fields)}
        />
    );
}
