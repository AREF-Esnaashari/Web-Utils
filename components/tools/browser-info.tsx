"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { browserInfo } from "@/lib/tools/developer";

export function BrowserInfoPage() {
    return (
        <TextTool
            name="Browser Info"
            description="Browser Info runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => browserInfo(text, fields)}
        />
    );
}
