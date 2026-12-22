"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { generateCsr } from "@/lib/x509";

const FIELDS: FormToolField[] = [
    {
        "id": "cn",
        "label": "Common name (domain)",
        "defaultValue": "example.com"
    },
    {
        "id": "san",
        "label": "Extra domains (one per line)",
        "type": "textarea",
        "defaultValue": ""
    },
    {
        "id": "o",
        "label": "Organisation",
        "defaultValue": ""
    },
    {
        "id": "ou",
        "label": "Department",
        "defaultValue": ""
    },
    {
        "id": "l",
        "label": "City",
        "defaultValue": ""
    },
    {
        "id": "st",
        "label": "State or province",
        "defaultValue": ""
    },
    {
        "id": "c",
        "label": "Country (2 letters)",
        "defaultValue": ""
    },
    {
        "id": "email",
        "label": "Email",
        "defaultValue": ""
    },
    {
        "id": "key",
        "label": "Key",
        "type": "select",
        "defaultValue": "ec-p256",
        "options": [
            {
                "value": "ec-p256",
                "label": "ECDSA P-256"
            },
            {
                "value": "ec-p384",
                "label": "ECDSA P-384"
            },
            {
                "value": "rsa-2048",
                "label": "RSA 2048"
            },
            {
                "value": "rsa-4096",
                "label": "RSA 4096"
            }
        ]
    }
];

export function CsrGeneratorPage() {
    return <FormTool name="Csr Generator" description="Create a certificate signing request and private key for TLS certificates." fields={FIELDS} calculate={(fields) => generateCsr(fields)} />;
}
