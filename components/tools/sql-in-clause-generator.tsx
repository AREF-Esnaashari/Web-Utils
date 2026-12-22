"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { sqlInClause } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "column",
        "label": "Column name (optional)",
        "kind": "text",
        "defaultValue": ""
    },
    {
        "id": "quote",
        "label": "Quoting",
        "kind": "select",
        "defaultValue": "auto",
        "options": [
            {
                "value": "auto",
                "label": "Auto (numbers unquoted)"
            },
            {
                "value": "single",
                "label": "Single quotes"
            },
            {
                "value": "double",
                "label": "Double quotes"
            },
            {
                "value": "none",
                "label": "None"
            }
        ]
    },
    {
        "id": "split",
        "label": "Items are separated by",
        "kind": "select",
        "defaultValue": "lines",
        "options": [
            {
                "value": "lines",
                "label": "New lines"
            },
            {
                "value": "comma",
                "label": "Commas or new lines"
            }
        ]
    },
    {
        "id": "unique",
        "label": "Remove duplicates",
        "kind": "checkbox",
        "defaultValue": "true"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: sqlInClause(text, values) };
}

export function SqlInClauseGeneratorPage() {
    return (
        <LiveTextTool
            name="SQL IN Clause Generator"
            description="Turn a list of values into a SQL IN (...) clause."
            options={OPTIONS}
            compute={compute}
            filename="sql-in-clause-generator.txt"
        />
    );
}
