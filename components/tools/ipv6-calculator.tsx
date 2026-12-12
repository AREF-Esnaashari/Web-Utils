"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { ipv6Calculator } from "@/lib/tools/developer";

export function Ipv6CalculatorPage() {
    return (
        <TextTool
            name="IPV6 Calculator"
            description="IPV6 Calculator runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => ipv6Calculator(text, fields)}
        />
    );
}
