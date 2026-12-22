"use client";

import { CaseTool } from "@/components/tool-kit/case-tool";

export function DotCasePage() {
    return (
        <CaseTool
            name="Dot Case"
            description="Convert words or identifiers to dot.case, handy for config keys and translation keys."
            mode="dot"
            filename="dot-case.txt"
            placeholder="Type phrases or identifiers, one per line"
        />
    );
}
