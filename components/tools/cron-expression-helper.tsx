"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { explainCron } from "@/lib/dev-helpers";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: explainCron(text) };
}

export function CronExpressionHelperPage() {
    return (
        <LiveTextTool
            name="Cron Expression Helper"
            description="Explain a cron expression in plain English and list its next run times."
            options={OPTIONS}
            compute={compute}
            filename="cron-expression-helper.txt"
        />
    );
}
