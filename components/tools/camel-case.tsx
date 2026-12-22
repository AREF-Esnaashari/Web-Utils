"use client";

import { CaseTool } from "@/components/tool-kit/case-tool";

export function CamelCasePage() {
    return (
        <CaseTool
            name="Camel Case"
            description="Convert words, snake_case or kebab-case names to camelCase, one identifier per line."
            mode="camel"
            filename="camel-case.txt"
            placeholder="Type phrases or identifiers, one per line"
        />
    );
}
