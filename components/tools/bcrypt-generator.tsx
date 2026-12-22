"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { bcryptTool } from "@/lib/password-hashing";

const FIELDS: FormToolField[] = [
    {
        "id": "mode",
        "label": "Mode",
        "type": "select",
        "defaultValue": "hash",
        "options": [
            {
                "value": "hash",
                "label": "Hash a password"
            },
            {
                "value": "verify",
                "label": "Verify against a hash"
            }
        ]
    },
    {
        "id": "password",
        "label": "Password",
        "defaultValue": ""
    },
    {
        "id": "cost",
        "label": "Cost (4 to 16)",
        "defaultValue": "10",
        "type": "number"
    },
    {
        "id": "hash",
        "label": "Hash to verify (verify mode)",
        "defaultValue": ""
    }
];

export function BcryptGeneratorPage() {
    return <FormTool name="BCRYPT Generator" description="Hash passwords with bcrypt or check a password against a bcrypt hash." fields={FIELDS} calculate={(fields) => bcryptTool(fields)} />;
}
