"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { pstTimeNow } from "@/lib/tools/calc";

export function PstTimeNowPage() {
    return (
        <FormTool
            name="Pst Time Now"
            description="Pst Time Now calculates the result in this browser. Nothing is uploaded."
            fields={[]}
            calculate={(fields) => pstTimeNow(fields)}
        />
    );
}
