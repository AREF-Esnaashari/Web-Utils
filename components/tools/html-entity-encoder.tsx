"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { htmlEntityEncoder } from "@/lib/tools/developer";

export function HtmlEntityEncoderPage() {
    return (
        <TextTool
            name="HTML Entity Encoder"
            description="HTML Entity Encoder runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => htmlEntityEncoder(text, fields)}
        />
    );
}
