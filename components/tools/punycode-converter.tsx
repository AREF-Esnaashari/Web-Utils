"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { punycodeConverter } from "@/lib/tools/developer";

export function PunycodeConverterPage() {
    return (
        <TextTool
            name="PUNYCODE Converter"
            description="PUNYCODE Converter runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => punycodeConverter(text, fields)}
        />
    );
}
