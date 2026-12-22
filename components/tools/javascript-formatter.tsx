"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { formatJavascript } from "@/lib/code-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "code",
        "label": "Code",
        "type": "textarea",
        "defaultValue": "const a={b:1,c:[1,2,3]};function f(x){return x*2}"
    },
    {
        "id": "parser",
        "label": "Language",
        "type": "select",
        "defaultValue": "babel",
        "options": [
            {
                "value": "babel",
                "label": "JavaScript"
            },
            {
                "value": "typescript",
                "label": "TypeScript"
            }
        ]
    },
    {
        "id": "indent",
        "label": "Indent",
        "type": "select",
        "defaultValue": "4",
        "options": [
            {
                "value": "2",
                "label": "2 spaces"
            },
            {
                "value": "4",
                "label": "4 spaces"
            },
            {
                "value": "tab",
                "label": "Tabs"
            }
        ]
    },
    {
        "id": "quotes",
        "label": "Quotes",
        "type": "select",
        "defaultValue": "double",
        "options": [
            {
                "value": "double",
                "label": "Double"
            },
            {
                "value": "single",
                "label": "Single"
            }
        ]
    },
    {
        "id": "semi",
        "label": "Semicolons",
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

export function JavascriptFormatterPage() {
    return <FormTool name="Javascript Formatter" description="Format JavaScript and TypeScript with Prettier." fields={FIELDS} calculate={(fields) => formatJavascript(fields)} />;
}
