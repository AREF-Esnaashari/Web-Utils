"use client";

import { CaseTool } from "@/components/tool-kit/case-tool";

export function ConstantCasePage() {
    return (
        <CaseTool
            name="Constant Case"
            description="Convert words or identifiers to CONSTANT_CASE (screaming snake case), one per line."
            mode="constant"
            filename="constant-case.txt"
            placeholder="Type phrases or identifiers, one per line"
        />
    );
}
