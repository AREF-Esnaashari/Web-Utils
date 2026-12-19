"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { bcryptGenerator } from "@/lib/tools/security";

export function BcryptGeneratorPage() {
    return (
        <TextTool
            name="BCRYPT Generator"
            description="BCRYPT Generator hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await bcryptGenerator(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
