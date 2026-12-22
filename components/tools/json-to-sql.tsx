"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { jsonToSql } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "table",
        "label": "Table name",
        "kind": "text",
        "defaultValue": "my_table"
    },
    {
        "id": "dialect",
        "label": "SQL dialect",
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
        "label": "Statements",
        "kind": "select",
        "defaultValue": "multi",
        "options": [
            {
                "value": "multi",
                "label": "One INSERT per row"
            },
            {
                "value": "single",
                "label": "Single multi-row INSERT"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: jsonToSql(text, values) };
}

export function JsonToSqlPage() {
    return (
        <LiveTextTool
            name="JSON To SQL"
            description="Generate SQL INSERT statements from a JSON array of objects."
            options={OPTIONS}
            compute={compute}
            filename="json-to-sql.txt"
        />
    );
}
