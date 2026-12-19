"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { rsaKeyGenerator } from "@/lib/tools/security";

export function RsaKeyGeneratorPage() {
    return (
        <TextTool
            name="RSA Key Generator"
            description="RSA Key Generator hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await rsaKeyGenerator(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
