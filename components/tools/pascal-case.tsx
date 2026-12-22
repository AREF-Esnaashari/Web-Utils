"use client";

import { CaseTool } from "@/components/tool-kit/case-tool";

export function PascalCasePage() {
    return (
        <CaseTool
            name="Pascal Case"
            description="Convert words, snake_case or camelCase names to PascalCase, one identifier per line."
            mode="pascal"
            filename="pascal-case.txt"
            placeholder="Type phrases or identifiers, one per line"
        />
    );
}
