"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { semverParser } from "@/lib/tools/developer";

export function SemverParserPage() {
    return (
        <TextTool
            name="Semver Parser"
            description="Semver Parser runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => semverParser(text, fields)}
        />
    );
}
