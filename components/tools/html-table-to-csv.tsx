"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { htmlTableToCsv } from "@/lib/stats-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "table",
        "label": "Table number (or all)",
        "kind": "text",
        "defaultValue": "1"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: htmlTableToCsv(text, values) };
}

export function HtmlTableToCsvPage() {
    return (
        <LiveTextTool
            name="HTML Table To CSV"
            description="Extract tables from HTML and convert them to CSV."
            options={OPTIONS}
            compute={compute}
            filename="html-table-to-csv.txt"
        />
    );
}
