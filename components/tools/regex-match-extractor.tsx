"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { regexMatchExtractor } from "@/lib/tools/developer";

export function RegexMatchExtractorPage() {
    return (
        <TextTool
            name="REGEX Match Extractor"
            description="REGEX Match Extractor runs on code and developer data in this tab."
            fields={[{"id":"a","label":"Pattern","type":"text","placeholder":"\\w+"}]}
            transform={(text, fields) => regexMatchExtractor(text, fields)}
        />
    );
}
