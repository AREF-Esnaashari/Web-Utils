"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { urlDecoder } from "@/lib/tools/developer";

export function UrlDecoderPage() {
    return (
        <TextTool
            name="URL Decoder"
            description="URL Decoder runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => urlDecoder(text, fields)}
        />
    );
}
