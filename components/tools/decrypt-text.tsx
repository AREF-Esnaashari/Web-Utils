"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { decryptText } from "@/lib/web-crypto-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "text",
        "label": "Encrypted text (starts with WU1.)",
        "type": "textarea",
        "defaultValue": ""
    },
    {
        "id": "passphrase",
        "label": "Passphrase",
        "type": "text",
        "defaultValue": ""
    }
];

export function DecryptTextPage() {
    return <FormTool name="Decrypt Text" description="Decrypt text that was encrypted with the Encrypt Text tool." fields={FIELDS} calculate={(fields) => decryptText(fields)} />;
}
