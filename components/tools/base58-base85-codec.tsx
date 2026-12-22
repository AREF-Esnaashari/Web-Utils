"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { base58Base85Codec } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "encoding",
        "label": "Encoding",
        "kind": "select",
        "defaultValue": "base58",
        "options": [
            {
                "value": "base58",
                "label": "Base58"
            },
            {
                "value": "ascii85",
                "label": "Ascii85 (Base85)"
            }
        ]
    },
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
    return { kind: "text", text: base58Base85Codec(text, values) };
}

export function Base58Base85CodecPage() {
    return (
        <LiveTextTool
            name="Base58 Base85 Codec"
            description="Encode and decode Base58 (Bitcoin alphabet) and Ascii85."
            options={OPTIONS}
            compute={compute}
            filename="base58-base85-codec.txt"
        />
    );
}
