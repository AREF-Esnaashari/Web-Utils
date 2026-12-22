"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { generateKeyPair } from "@/lib/web-crypto-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "algorithm",
        "label": "Algorithm",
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
                "value": "ec-p521",
                "label": "ECDSA P-521"
            },
            {
                "value": "ed25519",
                "label": "Ed25519"
            },
            {
                "value": "rsa-2048",
                "label": "RSA 2048"
            },
            {
                "value": "rsa-3072",
                "label": "RSA 3072"
            },
            {
                "value": "rsa-4096",
                "label": "RSA 4096"
            },
            {
                "value": "rsa-oaep-2048",
                "label": "RSA-OAEP 2048 (encryption)"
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
                "label": "PEM (SPKI / PKCS#8)"
            },
            {
                "value": "jwk",
                "label": "JWK"
            }
        ]
    }
];

export function KeyPairGeneratorPage() {
    return <FormTool name="Key Pair Generator" description="Generate RSA, ECDSA or Ed25519 key pairs as PEM or JWK." fields={FIELDS} calculate={(fields) => generateKeyPair(fields)} />;
}
