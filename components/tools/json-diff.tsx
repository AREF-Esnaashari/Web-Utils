"use client";

import { TwoInputTool, type TwoInputOption } from "@/components/tool-kit/two-input-tool";
import { jsonDiff } from "@/lib/diff-tools";

const OPTIONS: TwoInputOption[] = [
    {
        "id": "arrays",
        "label": "Arrays",
        "kind": "select",
        "defaultValue": "ordered",
        "options": [
            {
                "value": "ordered",
                "label": "Compare by position"
            },
            {
                "value": "unordered",
                "label": "Ignore order"
            }
        ]
    }
];

export function JsonDiffPage() {
    return (
        <TwoInputTool
            name="JSON Diff"
            description="Compare two JSON documents and list added, removed and changed values by path."
            labels={["First JSON","Second JSON"]}
            placeholders={["",""]}
            options={OPTIONS}
            compute={jsonDiff}
            filename="json-diff.txt"
            colorize
        />
    );
}
