"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { generateNanoids } from "@/lib/random-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "count",
        "label": "How many",
        "type": "number",
        "defaultValue": "5"
    },
    {
        "id": "size",
        "label": "Length",
        "type": "number",
        "defaultValue": "21"
    },
    {
        "id": "alphabet",
        "label": "Alphabet",
        "type": "select",
        "defaultValue": "urlsafe",
        "options": [
            {
                "value": "urlsafe",
                "label": "URL-safe (A-Za-z0-9_-)"
            },
            {
                "value": "alphanumeric",
                "label": "Alphanumeric"
            },
            {
                "value": "lowercase",
                "label": "Lowercase + digits"
            },
            {
                "value": "numbers",
                "label": "Digits only"
            },
            {
                "value": "nolookalikes",
                "label": "No look-alikes"
            }
        ]
    },
    {
        "id": "custom",
        "label": "Custom alphabet (optional)",
        "type": "text",
        "defaultValue": ""
    }
];

export function NanoidGeneratorPage() {
    return <FormTool name="NanoID Generator" description="Generate compact, URL-safe NanoIDs with a custom length and alphabet." fields={FIELDS} calculate={(fields) => generateNanoids(fields)} />;
}
