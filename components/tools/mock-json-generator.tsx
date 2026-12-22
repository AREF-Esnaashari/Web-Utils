"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { mockData } from "@/lib/stats-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "count",
        "label": "Records",
        "type": "number",
        "defaultValue": "10"
    },
    {
        "id": "schema",
        "label": "Fields (name:type, comma-separated)",
        "type": "text",
        "defaultValue": "id:id, name:name, email:email, city:city, active:bool"
    }
];

export function MockJsonGeneratorPage() {
    return <FormTool name="Mock JSON Generator" description="Generate realistic fake JSON records from a simple schema." fields={FIELDS} calculate={(fields) => mockData(fields)} />;
}
