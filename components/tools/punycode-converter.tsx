"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { punycodeConvert } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "mode",
        "label": "Mode",
        "kind": "select",
        "defaultValue": "auto",
        "options": [
            {
                "value": "auto",
                "label": "Detect"
            },
            {
                "value": "encode",
                "label": "Unicode to Punycode"
            },
            {
                "value": "decode",
                "label": "Punycode to Unicode"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: punycodeConvert(text, values) };
}

export function PunycodeConverterPage() {
    return (
        <LiveTextTool
            name="Punycode Converter"
            description="Convert international domain names to Punycode (xn--) and back."
            options={OPTIONS}
            compute={compute}
            filename="punycode-converter.txt"
        />
    );
}
