"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { curlToCode } from "@/lib/code-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "curl",
        "label": "cURL command",
        "type": "textarea",
        "defaultValue": "curl -X POST https://api.example.com/items -H 'Content-Type: application/json' -d '{\"name\":\"pen\"}'"
    },
    {
        "id": "target",
        "label": "Language",
        "type": "select",
        "defaultValue": "fetch",
        "options": [
            {
                "value": "fetch",
                "label": "JavaScript fetch"
            },
            {
                "value": "axios",
                "label": "JavaScript axios"
            },
            {
                "value": "python",
                "label": "Python requests"
            },
            {
                "value": "go",
                "label": "Go net/http"
            },
            {
                "value": "php",
                "label": "PHP cURL"
            }
        ]
    }
];

export function CurlConverterPage() {
    return <FormTool name="Curl Converter" description="Convert cURL commands to fetch, axios, Python requests, Go or PHP." fields={FIELDS} calculate={(fields) => curlToCode(fields)} />;
}
