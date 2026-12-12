"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { base32Codec } from "@/lib/tools/developer";

export function Base32CodecPage() {
    return (
        <TextTool
            name="Base32 Codec"
            description="Base32 Codec runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => base32Codec(text, fields)}
        />
    );
}
