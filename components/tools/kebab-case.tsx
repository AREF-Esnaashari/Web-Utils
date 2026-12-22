"use client";

import { CaseTool } from "@/components/tool-kit/case-tool";

export function KebabCasePage() {
    return (
        <CaseTool
            name="Kebab Case"
            description="Convert words, camelCase or snake_case names to kebab-case, one identifier per line."
            mode="kebab"
            filename="kebab-case.txt"
            placeholder="Type phrases or identifiers, one per line"
        />
    );
}
