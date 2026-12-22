"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { csvToSql } from "@/lib/data-tools";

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
    },
    {
        "id": "types",
        "label": "Values",
        "kind": "select",
        "defaultValue": "detect",
        "options": [
            {
                "value": "detect",
                "label": "Detect numbers and NULL"
            },
            {
                "value": "text",
                "label": "Quote everything"
            }
        ]
    },
    {
        "id": "create",
        "label": "Add CREATE TABLE",
        "kind": "checkbox",
        "defaultValue": "false"
    },
    {
        "id": "delimiter",
        "label": "Input delimiter",
        "kind": "select",
        "defaultValue": "auto",
        "options": [
            {
                "value": "auto",
                "label": "Detect"
            },
            {
                "value": "comma",
                "label": "Comma"
            },
            {
                "value": "tab",
                "label": "Tab"
            },
            {
                "value": "semicolon",
                "label": "Semicolon"
            },
            {
                "value": "pipe",
                "label": "Pipe"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: csvToSql(text, values) };
}

export function CsvToSqlPage() {
    return (
        <LiveTextTool
            name="CSV To SQL"
            description="Generate SQL INSERT statements (and CREATE TABLE) from CSV."
            options={OPTIONS}
            compute={compute}
            filename="csv-to-sql.txt"
        />
    );
}
