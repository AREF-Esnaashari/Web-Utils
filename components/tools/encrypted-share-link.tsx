"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { encryptedShareLink } from "@/lib/web-crypto-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "mode",
        "label": "Mode",
        "type": "select",
        "defaultValue": "create",
        "options": [
            {
                "value": "create",
                "label": "Create link"
            },
            {
                "value": "open",
                "label": "Open link"
            }
        ]
    },
    {
        "id": "text",
        "label": "Message or link",
        "type": "textarea",
        "defaultValue": ""
    },
    {
        "id": "passphrase",
        "label": "Passphrase (8+ characters)",
        "type": "text",
        "defaultValue": ""
    }
];

export function EncryptedShareLinkPage() {
    return <FormTool name="Encrypted Share Link" description="Create a link that carries an encrypted message only the passphrase can open." fields={FIELDS} calculate={(fields) => encryptedShareLink(fields)} />;
}
