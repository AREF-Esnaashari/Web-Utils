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
        "label": "Columns (name:type, comma-separated)",
        "type": "text",
        "defaultValue": "id:id, name:name, email:email, signup:date, plan:enum(free|pro|team)"
    }
];

export function MockCsvGeneratorPage() {
    return <FormTool name="Mock CSV Generator" description="Generate realistic fake CSV rows from a simple schema." fields={FIELDS} calculate={(fields) => mockData(fields, "csv")} />;
}
