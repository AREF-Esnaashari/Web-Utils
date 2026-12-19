"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { jwtDecoder } from "@/lib/tools/developer";

export function JwtDecoderPage() {
    return (
        <TextTool
            name="JWT Decoder"
            description="JWT Decoder runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => jwtDecoder(text, fields)}
        />
    );
}
