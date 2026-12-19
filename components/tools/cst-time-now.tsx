"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { cstTimeNow } from "@/lib/tools/calc";

export function CstTimeNowPage() {
    return (
        <FormTool
            name="Cst Time Now"
            description="Cst Time Now calculates the result in this browser. Nothing is uploaded."
            fields={[]}
            calculate={(fields) => cstTimeNow(fields)}
        />
    );
}
