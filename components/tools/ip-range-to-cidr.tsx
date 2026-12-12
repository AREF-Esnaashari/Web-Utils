"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { ipRangeToCidr } from "@/lib/tools/developer";

export function IpRangeToCidrPage() {
    return (
        <TextTool
            name="IP Range To CIDR"
            description="IP Range To CIDR runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => ipRangeToCidr(text, fields)}
        />
    );
}
