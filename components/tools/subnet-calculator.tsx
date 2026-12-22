"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { subnetInfo } from "@/lib/dev-helpers";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "stats", rows: subnetInfo(text) };
}

export function SubnetCalculatorPage() {
    return (
        <LiveTextTool
            name="Subnet Calculator"
            description="Calculate network, broadcast, host range and masks for an IPv4 subnet."
            options={OPTIONS}
            compute={compute}
            filename="subnet-calculator.txt"
        />
    );
}
