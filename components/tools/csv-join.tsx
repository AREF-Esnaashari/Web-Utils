"use client";

import { TwoInputTool, type TwoInputOption } from "@/components/tool-kit/two-input-tool";
import { csvJoin } from "@/lib/diff-tools";

const OPTIONS: TwoInputOption[] = [
    {
        "id": "key",
        "label": "Join column (both files)",
        "kind": "text",
        "defaultValue": "id"
    },
    {
        "id": "leftKey",
        "label": "Left column (optional)",
        "kind": "text",
        "defaultValue": ""
    },
    {
        "id": "rightKey",
        "label": "Right column (optional)",
        "kind": "text",
        "defaultValue": ""
    },
    {
        "id": "type",
        "label": "Join type",
        "kind": "select",
        "defaultValue": "inner",
        "options": [
            {
                "value": "inner",
                "label": "Inner"
            },
            {
                "value": "left",
                "label": "Left"
            },
            {
                "value": "right",
                "label": "Right"
            },
            {
                "value": "full",
                "label": "Full outer"
            }
        ]
    }
];

export function CsvJoinPage() {
    return (
        <TwoInputTool
            name="CSV Join"
            description="Join two CSV files on a shared column (inner, left, right or full join)."
            labels={["Left CSV","Right CSV"]}
            placeholders={["",""]}
            options={OPTIONS}
            compute={csvJoin}
            filename="csv-join.txt"
        />
    );
}
