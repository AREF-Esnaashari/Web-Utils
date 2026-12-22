"use client";

import { CaseTool } from "@/components/tool-kit/case-tool";

export function TitleCasePage() {
    return (
        <CaseTool
            name="Title Case"
            description="Convert text to Title Case with minor words lowercased and acronyms such as NASA kept intact."
            mode="title"
            filename="title-case.txt"
            placeholder="Type or paste a headline or title"
        />
    );
}
