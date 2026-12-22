"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { minifySql } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: minifySql(text) };
}

export function SqlMinifierPage() {
    return (
        <LiveTextTool
            name="SQL Minifier"
            description="Minify SQL by stripping comments and collapsing whitespace."
            options={OPTIONS}
            compute={compute}
            filename="sql-minifier.txt"
        />
    );
}
