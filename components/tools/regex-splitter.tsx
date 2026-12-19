"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { regexSplitter } from "@/lib/tools/developer";

export function RegexSplitterPage() {
    return (
        <TextTool
            name="REGEX Splitter"
            description="REGEX Splitter runs on code and developer data in this tab."
            fields={[{"id":"a","label":"Pattern","type":"text","placeholder":"\\w+"}]}
            transform={(text, fields) => regexSplitter(text, fields)}
        />
    );
}
