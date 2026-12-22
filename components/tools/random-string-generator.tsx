"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { generateRandomStrings } from "@/lib/random-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "length",
        "label": "Length",
        "type": "number",
        "defaultValue": "16"
    },
    {
        "id": "count",
        "label": "How many",
        "type": "number",
        "defaultValue": "5"
    },
    {
        "id": "charset",
        "label": "Characters",
        "type": "select",
        "defaultValue": "alnum",
        "options": [
            {
                "value": "alnum",
                "label": "Letters and digits"
            },
            {
                "value": "all",
                "label": "Letters, digits and symbols"
            },
            {
                "value": "letters",
                "label": "Letters only"
            },
            {
                "value": "lower",
                "label": "Lowercase + digits"
            },
            {
                "value": "upper",
                "label": "Uppercase + digits"
            },
            {
                "value": "digits",
                "label": "Digits only"
            },
            {
                "value": "hex",
                "label": "Hex"
            }
        ]
    },
    {
        "id": "ambiguous",
        "label": "Look-alike characters (0 O 1 l I)",
        "type": "select",
        "defaultValue": "keep",
        "options": [
            {
                "value": "keep",
                "label": "Keep"
            },
            {
                "value": "exclude",
                "label": "Exclude"
            }
        ]
    },
    {
        "id": "custom",
        "label": "Custom characters (optional)",
        "type": "text",
        "defaultValue": ""
    }
];

export function RandomStringGeneratorPage() {
    return <FormTool name="Random String Generator" description="Generate secure random strings from letters, digits and symbols." fields={FIELDS} calculate={(fields) => generateRandomStrings(fields)} />;
}
