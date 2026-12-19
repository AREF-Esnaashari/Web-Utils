"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { readmeGenerator } from "@/lib/tools/developer";

export function ReadmeGeneratorPage() {
    return (
        <TextTool
            name="Readme Generator"
            description="Readme Generator runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => readmeGenerator(text, fields)}
        />
    );
}
