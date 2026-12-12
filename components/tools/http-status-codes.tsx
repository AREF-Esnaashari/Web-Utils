"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { httpStatusCodes } from "@/lib/tools/developer";

export function HttpStatusCodesPage() {
    return (
        <TextTool
            name="HTTP Status Codes"
            description="HTTP Status Codes runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => httpStatusCodes(text, fields)}
        />
    );
}
