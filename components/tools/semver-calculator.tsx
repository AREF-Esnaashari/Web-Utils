"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { semverCalculator } from "@/lib/tools/developer";

export function SemverCalculatorPage() {
    return (
        <TextTool
            name="Semver Calculator"
            description="Semver Calculator runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => semverCalculator(text, fields)}
        />
    );
}
