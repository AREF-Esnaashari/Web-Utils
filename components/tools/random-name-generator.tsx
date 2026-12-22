"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { generateRandomNames } from "@/lib/random-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "count",
        "label": "How many",
        "type": "number",
        "defaultValue": "10"
    },
    {
        "id": "format",
        "label": "Format",
        "type": "select",
        "defaultValue": "full",
        "options": [
            {
                "value": "full",
                "label": "First Last"
            },
            {
                "value": "last-first",
                "label": "Last, First"
            },
            {
                "value": "first",
                "label": "First only"
            }
        ]
    }
];

export function RandomNameGeneratorPage() {
    return <FormTool name="Random Name Generator" description="Generate random first and last names for test data and placeholders." fields={FIELDS} calculate={(fields) => generateRandomNames(fields)} />;
}
