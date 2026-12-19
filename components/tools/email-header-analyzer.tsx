"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { emailHeaderAnalyzer } from "@/lib/tools/security";

export function EmailHeaderAnalyzerPage() {
    return (
        <TextTool
            name="Email Header Analyzer"
            description="Email Header Analyzer hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await emailHeaderAnalyzer(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
