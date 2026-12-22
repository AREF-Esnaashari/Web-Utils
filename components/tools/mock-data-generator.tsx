"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { mockData } from "@/lib/stats-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "count",
        "label": "Rows",
        "type": "number",
        "defaultValue": "10"
    },
    {
        "id": "schema",
        "label": "Fields (name:type, comma-separated)",
        "type": "text",
        "defaultValue": "id:id, name:name, email:email, company:company, price:price"
    },
    {
        "id": "format",
        "label": "Format",
        "type": "select",
        "defaultValue": "json",
        "options": [
            {
                "value": "json",
                "label": "JSON"
            },
            {
                "value": "csv",
                "label": "CSV"
            },
            {
                "value": "ndjson",
                "label": "NDJSON"
            },
            {
                "value": "sql",
                "label": "SQL INSERT"
            }
        ]
    }
];

export function MockDataGeneratorPage() {
    return <FormTool name="Mock Data Generator" description="Generate fake test data as JSON, CSV, NDJSON or SQL." fields={FIELDS} calculate={(fields) => mockData(fields)} />;
}
