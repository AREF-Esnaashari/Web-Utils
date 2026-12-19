"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { base64Decoder } from "@/lib/tools/developer";

export function Base64DecoderPage() {
    return (
        <TextTool
            name="BASE64 Decoder"
            description="BASE64 Decoder runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => base64Decoder(text, fields)}
        />
    );
}
