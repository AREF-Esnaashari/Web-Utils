"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { chmodCalculator } from "@/lib/tools/developer";

export function ChmodCalculatorPage() {
    return (
        <TextTool
            name="Chmod Calculator"
            description="Chmod Calculator runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => chmodCalculator(text, fields)}
        />
    );
}
