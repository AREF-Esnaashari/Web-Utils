"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { codeToImage } from "@/lib/tools/developer";

export function CodeToImagePage() {
    return (
        <TextTool
            name="Code To Image"
            description="Code To Image runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => codeToImage(text, fields)}
        />
    );
}
