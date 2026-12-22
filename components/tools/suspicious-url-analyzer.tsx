"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { analyzeUrl } from "@/lib/security-text-tools";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: analyzeUrl(text) };
}

export function SuspiciousUrlAnalyzerPage() {
    return (
        <LiveTextTool
            name="Suspicious URL Analyzer"
            description="Spot phishing warning signs in a URL without opening it."
            options={OPTIONS}
            compute={compute}
            filename="suspicious-url-analyzer.txt"
        />
    );
}
