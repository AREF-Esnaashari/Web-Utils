"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { constantCase } from "@/lib/tools/text";

export function ConstantCasePage() {
    return (
        <TextTool
            name="Constant Case"
            description="Constant Case transforms pasted text on this device."
            transform={(text, fields) => constantCase(text, fields)}
        />
    );
}
