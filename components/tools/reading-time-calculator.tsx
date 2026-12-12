"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { readingTimeCalculator } from "@/lib/tools/text";

export function ReadingTimeCalculatorPage() {
    return (
        <TextTool
            name="Reading Time Calculator"
            description="Reading Time Calculator transforms pasted text on this device."
            transform={(text, fields) => readingTimeCalculator(text, fields)}
        />
    );
}
