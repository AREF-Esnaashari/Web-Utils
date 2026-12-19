"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { aiTokenCounter } from "@/lib/tools/developer";

export function AiTokenCounterPage() {
    return (
        <TextTool
            name="AI Token Counter"
            description="AI Token Counter runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => aiTokenCounter(text, fields)}
        />
    );
}
