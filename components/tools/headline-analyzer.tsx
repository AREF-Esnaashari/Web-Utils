"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { headlineAnalyzer } from "@/lib/tools/text";

export function HeadlineAnalyzerPage() {
    return (
        <TextTool
            name="Headline Analyzer"
            description="Headline Analyzer builds social or marketing text on this device."
            transform={(text, fields) => headlineAnalyzer(text, fields)}
        />
    );
}
