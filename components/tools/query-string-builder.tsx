"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { queryStringBuilder } from "@/lib/tools/developer";

export function QueryStringBuilderPage() {
    return (
        <TextTool
            name="Query String Builder"
            description="Query String Builder runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => queryStringBuilder(text, fields)}
        />
    );
}
