"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { pemDerConverter } from "@/lib/tools/security";

export function PemDerConverterPage() {
    return (
        <TextTool
            name="PEM DER Converter"
            description="PEM DER Converter hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await pemDerConverter(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
