"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { base58Base85Codec } from "@/lib/tools/developer";

export function Base58Base85CodecPage() {
    return (
        <TextTool
            name="Base58 Base85 Codec"
            description="Base58 Base85 Codec runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => base58Base85Codec(text, fields)}
        />
    );
}
