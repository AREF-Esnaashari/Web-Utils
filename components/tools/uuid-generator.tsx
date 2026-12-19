"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { uuidGenerator } from "@/lib/tools/developer";

export function UuidGeneratorPage() {
    return (
        <TextTool
            name="UUID Generator"
            description="UUID Generator runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => uuidGenerator(text, fields)}
        />
    );
}
