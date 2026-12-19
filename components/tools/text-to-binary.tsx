"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { textToBinary } from "@/lib/tools/developer";

export function TextToBinaryPage() {
    return (
        <TextTool
            name="Text To Binary"
            description="Text To Binary runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => textToBinary(text, fields)}
        />
    );
}
