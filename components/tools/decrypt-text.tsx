"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { decryptText } from "@/lib/tools/security";

export function DecryptTextPage() {
    return (
        <TextTool
            name="Decrypt Text"
            description="Decrypt Text hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await decryptText(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
