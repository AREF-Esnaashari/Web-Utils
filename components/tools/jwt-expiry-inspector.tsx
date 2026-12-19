"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { jwtExpiryInspector } from "@/lib/tools/security";

export function JwtExpiryInspectorPage() {
    return (
        <TextTool
            name="JWT Expiry Inspector"
            description="JWT Expiry Inspector hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await jwtExpiryInspector(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
