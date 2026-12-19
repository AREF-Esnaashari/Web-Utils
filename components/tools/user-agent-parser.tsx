"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { userAgentParser } from "@/lib/tools/developer";

export function UserAgentParserPage() {
    return (
        <TextTool
            name="User Agent Parser"
            description="User Agent Parser runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => userAgentParser(text, fields)}
        />
    );
}
