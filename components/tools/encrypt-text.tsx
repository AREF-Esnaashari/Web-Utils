"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { encryptText } from "@/lib/tools/security";

export function EncryptTextPage() {
    return (
        <TextTool
            name="Encrypt Text"
            description="Encrypt Text hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await encryptText(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
