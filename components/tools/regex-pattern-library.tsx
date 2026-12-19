"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { regexPatternLibrary } from "@/lib/tools/developer";

export function RegexPatternLibraryPage() {
    return (
        <TextTool
            name="REGEX Pattern Library"
            description="REGEX Pattern Library runs on code and developer data in this tab."
            fields={[{"id":"a","label":"Pattern","type":"text","placeholder":"\\w+"}]}
            transform={(text, fields) => regexPatternLibrary(text, fields)}
        />
    );
}
