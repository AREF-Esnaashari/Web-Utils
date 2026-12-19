"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { hashIdentifier } from "@/lib/tools/security";

export function HashIdentifierPage() {
    return (
        <TextTool
            name="Hash Identifier"
            description="Hash Identifier hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await hashIdentifier(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
