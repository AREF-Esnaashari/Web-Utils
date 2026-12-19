"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { textAnalyzer } from "@/lib/tools/text";

export function TextAnalyzerPage() {
    return (
        <TextTool
            name="Text Analyzer"
            description="Text Analyzer transforms pasted text on this device."
            transform={(text, fields) => textAnalyzer(text, fields)}
        />
    );
}
