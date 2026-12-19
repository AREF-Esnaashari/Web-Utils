"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { randomIpMacGenerator } from "@/lib/tools/developer";

export function RandomIpMacGeneratorPage() {
    return (
        <TextTool
            name="Random IP MAC Generator"
            description="Random IP MAC Generator runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => randomIpMacGenerator(text, fields)}
        />
    );
}
