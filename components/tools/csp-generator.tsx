"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { buildCsp } from "@/lib/web-crypto-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "default",
        "label": "default-src",
        "type": "text",
        "defaultValue": "'self'"
    },
    {
        "id": "script",
        "label": "script-src",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "style",
        "label": "style-src",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "img",
        "label": "img-src",
        "type": "text",
        "defaultValue": "'self' data:"
    },
    {
        "id": "font",
        "label": "font-src",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "connect",
        "label": "connect-src",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "frame",
        "label": "frame-src",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "media",
        "label": "media-src",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "object",
        "label": "object-src",
        "type": "text",
        "defaultValue": "'none'"
    },
    {
        "id": "ancestors",
        "label": "frame-ancestors",
        "type": "text",
        "defaultValue": "'none'"
    },
    {
        "id": "base",
        "label": "base-uri",
        "type": "text",
        "defaultValue": "'self'"
    },
    {
        "id": "form",
        "label": "form-action",
        "type": "text",
        "defaultValue": "'self'"
    },
    {
        "id": "upgrade",
        "label": "upgrade-insecure-requests",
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
        "id": "report",
        "label": "report-uri (optional)",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "reportOnly",
        "label": "Report-only mode",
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

export function CspGeneratorPage() {
    return <FormTool name="CSP Generator" description="Build a Content-Security-Policy header with safe defaults." fields={FIELDS} calculate={(fields) => buildCsp(fields)} />;
}
