"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { htmlEntityDecoder } from "@/lib/tools/developer";

export function HtmlEntityDecoderPage() {
    return (
        <TextTool
            name="HTML Entity Decoder"
            description="HTML Entity Decoder runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => htmlEntityDecoder(text, fields)}
        />
    );
}
