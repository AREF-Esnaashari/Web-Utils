"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { gitBranchNameGenerator } from "@/lib/tools/developer";

export function GitBranchNameGeneratorPage() {
    return (
        <TextTool
            name="GIT Branch Name Generator"
            description="GIT Branch Name Generator runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => gitBranchNameGenerator(text, fields)}
        />
    );
}
