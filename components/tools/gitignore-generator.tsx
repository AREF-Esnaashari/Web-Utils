"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { gitignoreGenerator } from "@/lib/tools/developer";

export function GitignoreGeneratorPage() {
    return (
        <TextTool
            name="Gitignore Generator"
            description="Gitignore Generator runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => gitignoreGenerator(text, fields)}
        />
    );
}
