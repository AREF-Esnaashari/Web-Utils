"use client";

import { TwoInputTool, type TwoInputOption } from "@/components/tool-kit/two-input-tool";
import { csvDiff } from "@/lib/diff-tools";

const OPTIONS: TwoInputOption[] = [
    {
        "id": "key",
        "label": "Key column (optional)",
        "kind": "text",
        "defaultValue": "",
        "hint": "Match rows by this column, e.g. id"
    }
];

export function CsvDiffPage() {
    return (
        <TwoInputTool
            name="CSV Diff"
            description="Compare two CSV files row by row or by a key column."
            labels={["First CSV","Second CSV"]}
            placeholders={["",""]}
            options={OPTIONS}
            compute={csvDiff}
            filename="csv-diff.txt"
            colorize
        />
    );
}
