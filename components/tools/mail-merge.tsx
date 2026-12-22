"use client";

import { TwoInputTool, type TwoInputOption } from "@/components/tool-kit/two-input-tool";
import { mailMerge } from "@/lib/diff-tools";

const OPTIONS: TwoInputOption[] = [
    {
        "id": "separator",
        "label": "Separate documents with",
        "kind": "select",
        "defaultValue": "rule",
        "options": [
            {
                "value": "rule",
                "label": "A line"
            },
            {
                "value": "line",
                "label": "A blank line"
            },
            {
                "value": "none",
                "label": "Nothing"
            }
        ]
    }
];

export function MailMergePage() {
    return (
        <TwoInputTool
            name="Mail Merge"
            description="Fill a text template with each row of CSV data."
            labels={["Template (use {{column}})","Data (CSV with a header row)"]}
            placeholders={["Dear {{name}},\n\nYour order {{order}} ships on {{date | soon}}.","name,order,date\nAva,1001,Monday"]}
            options={OPTIONS}
            compute={mailMerge}
            filename="mail-merge.txt"
        />
    );
}
