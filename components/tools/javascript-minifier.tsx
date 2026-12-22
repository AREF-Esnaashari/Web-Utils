"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { minifyJavascript } from "@/lib/code-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "code",
        "label": "JavaScript",
        "type": "textarea",
        "defaultValue": "// add two numbers\nfunction add(a, b) {\n    return a + b;\n}"
    },
    {
        "id": "comments",
        "label": "Comments",
        "type": "select",
        "defaultValue": "remove",
        "options": [
            {
                "value": "remove",
                "label": "Remove"
            },
            {
                "value": "keep",
                "label": "Keep"
            }
        ]
    }
];

export function JavascriptMinifierPage() {
    return <FormTool name="Javascript Minifier" description="Remove whitespace and comments from JavaScript." fields={FIELDS} calculate={(fields) => minifyJavascript(fields)} />;
}
