"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { generateRandomNumbers } from "@/lib/random-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "min",
        "label": "Minimum",
        "type": "text",
        "defaultValue": "1"
    },
    {
        "id": "max",
        "label": "Maximum",
        "type": "text",
        "defaultValue": "100"
    },
    {
        "id": "count",
        "label": "How many",
        "type": "number",
        "defaultValue": "1"
    },
    {
        "id": "decimals",
        "label": "Decimal places",
        "type": "number",
        "defaultValue": "0"
    },
    {
        "id": "unique",
        "label": "No repeats",
        "type": "select",
        "defaultValue": "no",
        "options": [
            {
                "value": "no",
                "label": "No"
            },
            {
                "value": "yes",
                "label": "Yes"
            }
        ]
    },
    {
        "id": "sort",
        "label": "Sort",
        "type": "select",
        "defaultValue": "none",
        "options": [
            {
                "value": "none",
                "label": "Random order"
            },
            {
                "value": "asc",
                "label": "Ascending"
            },
            {
                "value": "desc",
                "label": "Descending"
            }
        ]
    },
    {
        "id": "separator",
        "label": "Separate with",
        "type": "select",
        "defaultValue": "newline",
        "options": [
            {
                "value": "newline",
                "label": "New lines"
            },
            {
                "value": "comma",
                "label": "Commas"
            }
        ]
    }
];

export function RandomNumberGeneratorPage() {
    return <FormTool name="Random Number Generator" description="Generate random numbers in a range, with decimals, sorting and no repeats." fields={FIELDS} calculate={(fields) => generateRandomNumbers(fields)} />;
}
