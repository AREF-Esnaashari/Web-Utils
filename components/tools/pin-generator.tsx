"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { pinGenerator } from "@/lib/tools/security";

export function PinGeneratorPage() {
    return (
        <TextTool
            name="Pin Generator"
            description="Pin Generator hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await pinGenerator(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
