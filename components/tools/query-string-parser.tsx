"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { queryStringParser } from "@/lib/tools/developer";

export function QueryStringParserPage() {
    return (
        <TextTool
            name="Query String Parser"
            description="Query String Parser runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => queryStringParser(text, fields)}
        />
    );
}
