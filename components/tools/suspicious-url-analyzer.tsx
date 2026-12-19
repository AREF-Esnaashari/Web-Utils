"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { suspiciousUrlAnalyzer } from "@/lib/tools/security";

export function SuspiciousUrlAnalyzerPage() {
    return (
        <TextTool
            name="Suspicious URL Analyzer"
            description="Suspicious URL Analyzer hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await suspiciousUrlAnalyzer(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
