"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { cssSpecificityCalculator } from "@/lib/tools/developer";

export function CssSpecificityCalculatorPage() {
    return (
        <TextTool
            name="CSS Specificity Calculator"
            description="CSS Specificity Calculator runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => cssSpecificityCalculator(text, fields)}
        />
    );
}
