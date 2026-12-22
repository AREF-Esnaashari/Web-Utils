"use client";

import { CaseTool } from "@/components/tool-kit/case-tool";

export function LowercasePage() {
    return (
        <CaseTool
            name="Lowercase"
            description="Convert text to lowercase instantly, with full Unicode support, copy and .txt download."
            mode="lower"
            filename="lowercase.txt"
            placeholder="Type or paste text to convert to lowercase"
        />
    );
}
