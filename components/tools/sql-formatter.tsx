"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { formatSql } from "@/lib/dev-helpers";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "case",
        "label": "Keywords",
        "kind": "select",
        "defaultValue": "upper",
        "options": [
            {
                "value": "upper",
                "label": "UPPERCASE"
            },
            {
                "value": "lower",
                "label": "lowercase"
            },
            {
                "value": "keep",
                "label": "Keep"
            }
        ]
    },
    {
        "id": "indent",
        "label": "Indent",
        "kind": "select",
        "defaultValue": "4",
        "options": [
            {
                "value": "2",
                "label": "2 spaces"
            },
            {
                "value": "4",
                "label": "4 spaces"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: formatSql(text, values) };
}

export function SqlFormatterPage() {
    return (
        <LiveTextTool
            name="SQL Formatter"
            description="Format SQL with keywords on new lines and consistent indentation."
            options={OPTIONS}
            compute={compute}
            filename="sql-formatter.txt"
        />
    );
}
