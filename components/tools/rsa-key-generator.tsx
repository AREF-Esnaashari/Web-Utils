"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { generateKeyPair } from "@/lib/web-crypto-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "algorithm",
        "label": "Key size",
        "type": "select",
        "defaultValue": "rsa-2048",
        "options": [
            {
                "value": "rsa-2048",
                "label": "2048-bit"
            },
            {
                "value": "rsa-3072",
                "label": "3072-bit"
            },
            {
                "value": "rsa-4096",
                "label": "4096-bit"
            },
            {
                "value": "rsa-oaep-2048",
                "label": "2048-bit for encryption (OAEP)"
            }
        ]
    },
    {
        "id": "format",
        "label": "Format",
        "type": "select",
        "defaultValue": "pem",
        "options": [
            {
                "value": "pem",
                "label": "PEM"
            },
            {
                "value": "jwk",
                "label": "JWK"
            }
        ]
    }
];

export function RsaKeyGeneratorPage() {
    return <FormTool name="RSA Key Generator" description="Generate RSA public/private key pairs (2048, 3072 or 4096-bit) in PEM." fields={FIELDS} calculate={(fields) => generateKeyPair(fields)} />;
}
