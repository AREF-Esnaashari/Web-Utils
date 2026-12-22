"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { emailSignature } from "@/lib/extra-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "name",
        "label": "Name",
        "type": "text",
        "defaultValue": "Ava Chen"
    },
    {
        "id": "title",
        "label": "Job title",
        "type": "text",
        "defaultValue": "Product Designer"
    },
    {
        "id": "company",
        "label": "Company",
        "type": "text",
        "defaultValue": "Acme Inc."
    },
    {
        "id": "phone",
        "label": "Phone",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "email",
        "label": "Email",
        "type": "text",
        "defaultValue": "ava@example.com"
    },
    {
        "id": "website",
        "label": "Website",
        "type": "text",
        "defaultValue": "example.com"
    },
    {
        "id": "tagline",
        "label": "Tagline (optional)",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "color",
        "label": "Accent colour (hex)",
        "type": "text",
        "defaultValue": "#2563eb"
    }
];

export function EmailSignatureGeneratorPage() {
    return <FormTool name="Email Signature Generator" description="Create a clean HTML email signature for Gmail, Outlook and Apple Mail." fields={FIELDS} calculate={(fields) => emailSignature(fields)} />;
}
