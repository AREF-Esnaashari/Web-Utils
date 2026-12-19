"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { jwtGenerator } from "@/lib/tools/security";

export function JwtGeneratorPage() {
    return (
        <TextTool
            name="JWT Generator"
            description="JWT Generator hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await jwtGenerator(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
