"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { javascriptMinifier } from "@/lib/tools/developer";

export function JavascriptMinifierPage() {
    return (
        <TextTool
            name="Javascript Minifier"
            description="Javascript Minifier runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => javascriptMinifier(text, fields)}
        />
    );
}
