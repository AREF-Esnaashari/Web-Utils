"use client";

import { CaseTool } from "@/components/tool-kit/case-tool";

export function PathCasePage() {
    return (
        <CaseTool
            name="Path Case"
            description="Convert words or identifiers to path/case, separating words with forward slashes."
            mode="path"
            filename="path-case.txt"
            placeholder="Type phrases or identifiers, one per line"
        />
    );
}
