"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { tsvToCsv } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: tsvToCsv(text) };
}

export function TsvToCsvPage() {
    return (
        <LiveTextTool
            name="TSV To CSV"
            description="Convert tab-separated values to CSV."
            options={OPTIONS}
            compute={compute}
            filename="tsv-to-csv.txt"
        />
    );
}
