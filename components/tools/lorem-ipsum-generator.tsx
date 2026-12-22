"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { generateLorem } from "@/lib/random-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "count",
        "label": "How many",
        "type": "number",
        "defaultValue": "3"
    },
    {
        "id": "unit",
        "label": "Unit",
        "type": "select",
        "defaultValue": "paragraphs",
        "options": [
            {
                "value": "paragraphs",
                "label": "Paragraphs"
            },
            {
                "value": "sentences",
                "label": "Sentences"
            },
            {
                "value": "words",
                "label": "Words"
            }
        ]
    },
    {
        "id": "start",
        "label": "Start with 'Lorem ipsum'",
        "type": "select",
        "defaultValue": "yes",
        "options": [
            {
                "value": "yes",
                "label": "Yes"
            },
            {
                "value": "no",
                "label": "No"
            }
        ]
    },
    {
        "id": "html",
        "label": "Wrap paragraphs in <p>",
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
    }
];

export function LoremIpsumGeneratorPage() {
    return <FormTool name="Lorem Ipsum Generator" description="Generate lorem ipsum placeholder paragraphs, sentences or words." fields={FIELDS} calculate={(fields) => generateLorem(fields)} />;
}
