"use client";

import { CaseTool } from "@/components/tool-kit/case-tool";

export function UppercasePage() {
    return (
        <CaseTool
            name="Uppercase"
            description="Convert text to UPPERCASE instantly, with full Unicode support, copy and .txt download."
            mode="upper"
            filename="uppercase.txt"
            placeholder="Type or paste text to convert to UPPERCASE"
        />
    );
}
