"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { passwordGenerator } from "@/lib/tools/security";

export function PasswordGeneratorPage() {
    return (
        <TextTool
            name="Password Generator"
            description="Password Generator hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await passwordGenerator(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
