"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { regexTester } from "@/lib/tools/developer";

export function RegexTesterPage() {
    return (
        <TextTool
            name="REGEX Tester"
            description="REGEX Tester runs on code and developer data in this tab."
            fields={[{"id":"a","label":"Pattern","type":"text","placeholder":"\\w+"}]}
            transform={(text, fields) => regexTester(text, fields)}
        />
    );
}
