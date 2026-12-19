"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { cssPlayground } from "@/lib/tools/developer";

export function CssPlaygroundPage() {
    return (
        <TextTool
            name="CSS Playground"
            description="CSS Playground runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => cssPlayground(text, fields)}
        />
    );
}
