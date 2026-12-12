"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { httpHeadersReference } from "@/lib/tools/developer";

export function HttpHeadersReferencePage() {
    return (
        <TextTool
            name="HTTP Headers Reference"
            description="HTTP Headers Reference runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => httpHeadersReference(text, fields)}
        />
    );
}
