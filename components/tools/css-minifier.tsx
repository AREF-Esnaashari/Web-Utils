"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { cssMinifier } from "@/lib/tools/developer";

export function CssMinifierPage() {
    return (
        <TextTool
            name="CSS Minifier"
            description="CSS Minifier runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => cssMinifier(text, fields)}
        />
    );
}
