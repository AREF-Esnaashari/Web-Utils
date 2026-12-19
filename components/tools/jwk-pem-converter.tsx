"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { jwkPemConverter } from "@/lib/tools/security";

export function JwkPemConverterPage() {
    return (
        <TextTool
            name="Jwk PEM Converter"
            description="Jwk PEM Converter hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await jwkPemConverter(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
