"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { subnetSplitter } from "@/lib/tools/developer";

export function SubnetSplitterPage() {
    return (
        <TextTool
            name="Subnet Splitter"
            description="Subnet Splitter runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => subnetSplitter(text, fields)}
        />
    );
}
