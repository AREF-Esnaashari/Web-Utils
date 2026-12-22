"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { encryptText } from "@/lib/web-crypto-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "text",
        "label": "Text to encrypt",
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

export function EncryptTextPage() {
    return <FormTool name="Encrypt Text" description="Encrypt text with a passphrase using AES-256-GCM, entirely in your browser." fields={FIELDS} calculate={(fields) => encryptText(fields)} />;
}
