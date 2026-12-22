"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { urlDecode } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "plus",
        "label": "Treat + as a space",
        "kind": "checkbox",
        "defaultValue": "true"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: urlDecode(text, values) };
}

export function UrlDecoderPage() {
    return (
        <LiveTextTool
            name="URL Decoder"
            description="Decode percent-encoded URLs and query strings."
            options={OPTIONS}
            compute={compute}
            filename="url-decoder.txt"
        />
    );
}
