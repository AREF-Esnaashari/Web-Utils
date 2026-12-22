"use client";

import { CaseTool } from "@/components/tool-kit/case-tool";

export function SnakeCasePage() {
    return (
        <CaseTool
            name="Snake Case"
            description="Convert words, camelCase or kebab-case names to snake_case, one identifier per line."
            mode="snake"
            filename="snake-case.txt"
            placeholder="Type phrases or identifiers, one per line"
        />
    );
}
