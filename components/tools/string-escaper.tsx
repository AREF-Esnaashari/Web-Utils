"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { stringEscaper } from "@/lib/tools/developer";

export function StringEscaperPage() {
    return (
        <TextTool
            name="String Escaper"
            description="String Escaper runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => stringEscaper(text, fields)}
        />
    );
}
