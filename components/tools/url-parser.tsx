"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { urlParser } from "@/lib/tools/developer";

export function UrlParserPage() {
    return (
        <TextTool
            name="URL Parser"
            description="URL Parser runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => urlParser(text, fields)}
        />
    );
}
