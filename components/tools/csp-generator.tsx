"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { cspGenerator } from "@/lib/tools/security";

export function CspGeneratorPage() {
    return (
        <TextTool
            name="Csp Generator"
            description="Csp Generator hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await cspGenerator(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
