"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { htmlToJsx } from "@/lib/tools/developer";

export function HtmlToJsxPage() {
    return (
        <TextTool
            name="HTML To Jsx"
            description="HTML To Jsx runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => htmlToJsx(text, fields)}
        />
    );
}
