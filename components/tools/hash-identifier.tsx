"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { identifyHash } from "@/lib/security-text-tools";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: identifyHash(text) };
}

export function HashIdentifierPage() {
    return (
        <LiveTextTool
            name="Hash Identifier"
            description="Guess which algorithm produced a hash from its length and format."
            options={OPTIONS}
            compute={compute}
            filename="hash-identifier.txt"
        />
    );
}
