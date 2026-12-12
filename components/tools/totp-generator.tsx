"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { totpGenerator } from "@/lib/tools/security";

export function TotpGeneratorPage() {
    return (
        <TextTool
            name="TOTP Generator"
            description="TOTP Generator hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await totpGenerator(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
