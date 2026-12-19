"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { certificateDecoder } from "@/lib/tools/security";

export function CertificateDecoderPage() {
    return (
        <TextTool
            name="Certificate Decoder"
            description="Certificate Decoder hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await certificateDecoder(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
