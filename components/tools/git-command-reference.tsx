"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { gitCommandReference } from "@/lib/tools/developer";

export function GitCommandReferencePage() {
    return (
        <TextTool
            name="GIT Command Reference"
            description="GIT Command Reference runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => gitCommandReference(text, fields)}
        />
    );
}
