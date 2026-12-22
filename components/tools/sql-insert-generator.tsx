"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { sqlInsertFromTable } from "@/lib/stats-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "table",
        "label": "Table name",
        "kind": "text",
        "defaultValue": "my_table"
    },
    {
        "id": "dialect",
        "label": "Dialect",
        "kind": "select",
        "defaultValue": "postgres",
        "options": [
            {
                "value": "postgres",
                "label": "PostgreSQL / SQLite"
            },
            {
                "value": "mysql",
                "label": "MySQL"
            },
            {
                "value": "sqlserver",
                "label": "SQL Server"
            }
        ]
    },
    {
        "id": "batch",
        "label": "Rows per INSERT",
        "kind": "number",
        "defaultValue": "1"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: sqlInsertFromTable(text, values) };
}

export function SqlInsertGeneratorPage() {
    return (
        <LiveTextTool
            name="SQL Insert Generator"
            description="Generate SQL INSERT statements from CSV, TSV, JSON or a Markdown table."
            options={OPTIONS}
            compute={compute}
            filename="sql-insert-generator.txt"
        />
    );
}
