"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { randomHexGenerator } from "@/lib/tools/security";

export function RandomHexGeneratorPage() {
    return (
        <TextTool
            name="Random HEX Generator"
            description="Random HEX Generator hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await randomHexGenerator(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
