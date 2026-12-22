"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { analyzeEmailHeaders } from "@/lib/security-text-tools";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: analyzeEmailHeaders(text) };
}

export function EmailHeaderAnalyzerPage() {
    return (
        <LiveTextTool
            name="Email Header Analyzer"
            description="Read raw email headers: SPF, DKIM, DMARC results and the delivery path."
            options={OPTIONS}
            compute={compute}
            filename="email-header-analyzer.txt"
        />
    );
}
