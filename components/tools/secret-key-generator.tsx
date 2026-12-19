"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { secretKeyGenerator } from "@/lib/tools/security";

export function SecretKeyGeneratorPage() {
    return (
        <TextTool
            name="Secret Key Generator"
            description="Secret Key Generator hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await secretKeyGenerator(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
