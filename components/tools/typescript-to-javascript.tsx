"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { typescriptToJavascript } from "@/lib/code-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "code",
        "label": "TypeScript",
        "type": "textarea",
        "defaultValue": "interface User { name: string }\nexport const greet = (u: User): string => `Hi ${u.name}`;"
    },
    {
        "id": "jsx",
        "label": "Contains JSX",
        "type": "select",
        "defaultValue": "no",
        "options": [
            {
                "value": "no",
                "label": "No"
            },
            {
                "value": "yes",
                "label": "Yes (TSX)"
            }
        ]
    },
    {
        "id": "format",
        "label": "Format output",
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
    }
];

export function TypescriptToJavascriptPage() {
    return <FormTool name="Typescript To Javascript" description="Strip TypeScript types and get plain JavaScript." fields={FIELDS} calculate={(fields) => typescriptToJavascript(fields)} />;
}
