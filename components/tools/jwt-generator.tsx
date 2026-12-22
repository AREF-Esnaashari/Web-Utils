"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { signJwt } from "@/lib/web-crypto-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "payload",
        "label": "Payload (JSON)",
        "type": "textarea",
        "defaultValue": "{\"sub\":\"1234\",\"name\":\"Ava\"}"
    },
    {
        "id": "secret",
        "label": "Secret (16+ characters)",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "algorithm",
        "label": "Algorithm",
        "type": "select",
        "defaultValue": "HS256",
        "options": [
            {
                "value": "HS256",
                "label": "HS256"
            },
            {
                "value": "HS384",
                "label": "HS384"
            },
            {
                "value": "HS512",
                "label": "HS512"
            }
        ]
    },
    {
        "id": "expiresIn",
        "label": "Expires in (minutes, 0 = never)",
        "type": "number",
        "defaultValue": "60"
    },
    {
        "id": "iat",
        "label": "Add issued-at (iat)",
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
    }
];

export function JwtGeneratorPage() {
    return <FormTool name="JWT Generator" description="Create and sign HS256, HS384 or HS512 JSON Web Tokens." fields={FIELDS} calculate={(fields) => signJwt(fields)} />;
}
