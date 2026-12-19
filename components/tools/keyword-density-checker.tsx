"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { keywordDensityChecker } from "@/lib/tools/text";

export function KeywordDensityCheckerPage() {
    return (
        <TextTool
            name="Keyword Density Checker"
            description="Keyword Density Checker builds social or marketing text on this device."
            transform={(text, fields) => keywordDensityChecker(text, fields)}
        />
    );
}
