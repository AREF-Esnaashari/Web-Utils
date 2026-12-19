"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { argon2Hash } from "@/lib/tools/security";

export function Argon2HashPage() {
    return (
        <TextTool
            name="ARGON2 Hash"
            description="ARGON2 Hash hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await argon2Hash(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
