"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { sqlFormatter } from "@/lib/tools/developer";

export function SqlFormatterPage() {
    return (
        <TextTool
            name="SQL Formatter"
            description="SQL Formatter runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => sqlFormatter(text, fields)}
        />
    );
}
