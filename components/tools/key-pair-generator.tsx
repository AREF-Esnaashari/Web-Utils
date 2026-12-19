"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { keyPairGenerator } from "@/lib/tools/security";

export function KeyPairGeneratorPage() {
    return (
        <TextTool
            name="Key Pair Generator"
            description="Key Pair Generator hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await keyPairGenerator(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
