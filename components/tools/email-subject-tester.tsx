"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { emailSubjectTester } from "@/lib/tools/text";

export function EmailSubjectTesterPage() {
    return (
        <TextTool
            name="Email Subject Tester"
            description="Email Subject Tester builds social or marketing text on this device."
            transform={(text, fields) => emailSubjectTester(text, fields)}
        />
    );
}
