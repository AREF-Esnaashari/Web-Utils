"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { randomBytesGenerator } from "@/lib/tools/security";

export function RandomBytesGeneratorPage() {
    return (
        <TextTool
            name="Random Bytes Generator"
            description="Random Bytes Generator hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await randomBytesGenerator(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
