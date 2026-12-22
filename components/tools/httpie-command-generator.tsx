"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { httpieCommand } from "@/lib/dev-helpers";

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

export function HttpieCommandGeneratorPage() {
    return <FormTool name="HTTPie Command Generator" description="Build an HTTPie command from a method, URL, headers and body." fields={FIELDS} calculate={(fields) => httpieCommand(fields)} />;
}
