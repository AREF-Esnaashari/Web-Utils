"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { htmlMinifier } from "@/lib/tools/developer";

export function HtmlMinifierPage() {
    return (
        <TextTool
            name="HTML Minifier"
            description="HTML Minifier runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => htmlMinifier(text, fields)}
        />
    );
}
