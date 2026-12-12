"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { githubUrlParser } from "@/lib/tools/developer";

export function GithubUrlParserPage() {
    return (
        <TextTool
            name="Github URL Parser"
            description="Github URL Parser runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => githubUrlParser(text, fields)}
        />
    );
}
