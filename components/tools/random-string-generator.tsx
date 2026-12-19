"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { randomStringGenerator } from "@/lib/tools/security";

export function RandomStringGeneratorPage() {
    return (
        <TextTool
            name="Random String Generator"
            description="Random String Generator hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await randomStringGenerator(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
