"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { nanoidGenerator } from "@/lib/tools/developer";

export function NanoidGeneratorPage() {
    return (
        <TextTool
            name="NANOID Generator"
            description="NANOID Generator runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => nanoidGenerator(text, fields)}
        />
    );
}
