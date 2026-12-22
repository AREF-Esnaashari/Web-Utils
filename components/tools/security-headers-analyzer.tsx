"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { analyzeSecurityHeaders } from "@/lib/security-text-tools";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: analyzeSecurityHeaders(text) };
}

export function SecurityHeadersAnalyzerPage() {
    return (
        <LiveTextTool
            name="Security Headers Analyzer"
            description="Check pasted HTTP response headers for missing or weak security headers."
            options={OPTIONS}
            compute={compute}
            filename="security-headers-analyzer.txt"
        />
    );
}
