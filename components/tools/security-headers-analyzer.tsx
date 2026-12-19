"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { securityHeadersAnalyzer } from "@/lib/tools/security";

export function SecurityHeadersAnalyzerPage() {
    return (
        <TextTool
            name="Security Headers Analyzer"
            description="Security Headers Analyzer hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await securityHeadersAnalyzer(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
