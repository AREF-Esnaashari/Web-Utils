"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { conventionalCommitBuilder } from "@/lib/tools/developer";

export function ConventionalCommitBuilderPage() {
    return (
        <TextTool
            name="Conventional Commit Builder"
            description="Conventional Commit Builder runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => conventionalCommitBuilder(text, fields)}
        />
    );
}
