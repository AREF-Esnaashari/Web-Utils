"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { axiosSnippet } from "@/lib/dev-helpers";

const FIELDS: FormToolField[] = [
    {
        "id": "method",
        "label": "Method",
        "type": "select",
        "defaultValue": "GET",
        "options": [
            {
                "value": "GET",
                "label": "GET"
            },
            {
                "value": "POST",
                "label": "POST"
            },
            {
                "value": "PUT",
                "label": "PUT"
            },
            {
                "value": "PATCH",
                "label": "PATCH"
            },
            {
                "value": "DELETE",
                "label": "DELETE"
            },
            {
                "value": "HEAD",
                "label": "HEAD"
            },
            {
                "value": "OPTIONS",
                "label": "OPTIONS"
            }
        ]
    },
    {
        "id": "url",
        "label": "URL",
        "type": "text",
        "defaultValue": "https://api.example.com/items"
    },
    {
        "id": "headers",
        "label": "Headers (Name: value; separate with ;)",
        "type": "text",
        "defaultValue": "Accept: application/json"
    },
    {
        "id": "body",
        "label": "Body (optional)",
        "type": "text",
        "defaultValue": ""
    }
];

export function AxiosCodeGeneratorPage() {
    return <FormTool name="Axios Code Generator" description="Generate JavaScript axios request code from a method, URL, headers and body." fields={FIELDS} calculate={(fields) => axiosSnippet(fields)} />;
}
