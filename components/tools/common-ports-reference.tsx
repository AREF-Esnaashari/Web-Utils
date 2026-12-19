"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { commonPortsReference } from "@/lib/tools/developer";

export function CommonPortsReferencePage() {
    return (
        <TextTool
            name="Common Ports Reference"
            description="Common Ports Reference runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => commonPortsReference(text, fields)}
        />
    );
}
