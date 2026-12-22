"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { generateSshKey } from "@/lib/x509";

const FIELDS: FormToolField[] = [
    {
        "id": "type",
        "label": "Key type",
        "type": "select",
        "defaultValue": "ed25519",
        "options": [
            {
                "value": "ed25519",
                "label": "Ed25519 (recommended)"
            },
            {
                "value": "rsa-3072",
                "label": "RSA 3072"
            },
            {
                "value": "rsa-4096",
                "label": "RSA 4096"
            }
        ]
    },
    {
        "id": "comment",
        "label": "Comment",
        "defaultValue": "me@laptop"
    }
];

export function SshKeyGeneratorPage() {
    return <FormTool name="SSH Key Generator" description="Generate Ed25519 or RSA SSH key pairs in your browser." fields={FIELDS} calculate={(fields) => generateSshKey(fields)} />;
}
