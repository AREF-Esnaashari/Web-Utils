"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { cronExpressionHelper } from "@/lib/tools/developer";

export function CronExpressionHelperPage() {
    return (
        <TextTool
            name="CRON Expression Helper"
            description="CRON Expression Helper runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => cronExpressionHelper(text, fields)}
        />
    );
}
