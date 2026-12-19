"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { subnetCalculator } from "@/lib/tools/developer";

export function SubnetCalculatorPage() {
    return (
        <TextTool
            name="Subnet Calculator"
            description="Subnet Calculator runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => subnetCalculator(text, fields)}
        />
    );
}
