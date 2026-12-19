"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { ipv6Calculator } from "@/lib/tools/developer";

export function Ipv6CalculatorPage() {
    return (
        <TextTool
            name="IPV6 Calculator"
            description="Enter an IPv6 address or subnet, like 2001:db8::1/64, to get the network, range, mask and address count."
            fields={[]}
            transform={(text, fields) => ipv6Calculator(text, fields)}
        />
    );
}
