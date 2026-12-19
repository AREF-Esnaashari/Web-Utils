"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { diffChecker } from "@/lib/tools/developer";

export function DiffCheckerPage() {
    return (
        <TextTool
            name="Diff Checker"
            description="Diff Checker runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => diffChecker(text, fields)}
        />
    );
}
