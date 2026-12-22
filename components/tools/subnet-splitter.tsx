"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { splitSubnet } from "@/lib/dev-helpers";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "prefix",
        "label": "New prefix length",
        "kind": "number",
        "defaultValue": "26"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: splitSubnet(text, values) };
}

export function SubnetSplitterPage() {
    return (
        <LiveTextTool
            name="Subnet Splitter"
            description="Split an IPv4 network into smaller subnets."
            options={OPTIONS}
            compute={compute}
            filename="subnet-splitter.txt"
        />
    );
}
