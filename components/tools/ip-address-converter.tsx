"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { ipAddressConverter } from "@/lib/tools/developer";

export function IpAddressConverterPage() {
    return (
        <TextTool
            name="IP Address Converter"
            description="IP Address Converter runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => ipAddressConverter(text, fields)}
        />
    );
}
