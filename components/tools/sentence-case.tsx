"use client";

import { CaseTool } from "@/components/tool-kit/case-tool";

export function SentenceCasePage() {
    return (
        <CaseTool
            name="Sentence Case"
            description="Convert text to Sentence case, capitalising the first letter of each sentence and the pronoun I."
            mode="sentence"
            filename="sentence-case.txt"
            placeholder="Type or paste text to convert to Sentence case"
        />
    );
}
