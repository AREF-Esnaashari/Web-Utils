"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { base32Codec } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "mode",
        "label": "Mode",
        "kind": "select",
        "defaultValue": "encode",
        "options": [
            {
                "value": "encode",
                "label": "Encode"
            },
            {
                "value": "decode",
                "label": "Decode"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: base32Codec(text, values) };
}

export function Base32CodecPage() {
    return (
        <LiveTextTool
            name="Base32 Codec"
            description="Encode text to Base32 (RFC 4648) or decode Base32."
            options={OPTIONS}
            compute={compute}
            filename="base32-codec.txt"
        />
    );
}
