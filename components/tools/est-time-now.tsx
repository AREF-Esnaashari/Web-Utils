"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { estTimeNow } from "@/lib/tools/calc";

export function EstTimeNowPage() {
    return (
        <FormTool
            name="Est Time Now"
            description="Est Time Now calculates the result in this browser. Nothing is uploaded."
            fields={[]}
            calculate={(fields) => estTimeNow(fields)}
        />
    );
}
