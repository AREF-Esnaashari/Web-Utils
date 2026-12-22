"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { generateRandomHex } from "@/lib/random-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "length",
        "label": "Hex digits",
        "type": "number",
        "defaultValue": "32"
    },
    {
        "id": "count",
        "label": "How many",
        "type": "number",
        "defaultValue": "5"
    },
    {
        "id": "prefix",
        "label": "Prefix",
        "type": "select",
        "defaultValue": "none",
        "options": [
            {
                "value": "none",
                "label": "None"
            },
            {
                "value": "0x",
                "label": "0x"
            },
            {
                "value": "#",
                "label": "#"
            }
        ]
    },
    {
        "id": "case",
        "label": "Letter case",
        "type": "select",
        "defaultValue": "lower",
        "options": [
            {
                "value": "lower",
                "label": "Lowercase"
            },
            {
                "value": "upper",
                "label": "Uppercase"
            }
        ]
    }
];

export function RandomHexGeneratorPage() {
    return <FormTool name="Random Hex Generator" description="Generate random hexadecimal strings for keys, tokens and test data." fields={FIELDS} calculate={(fields) => generateRandomHex(fields)} />;
}
