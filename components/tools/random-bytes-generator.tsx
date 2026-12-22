"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { generateRandomBytes } from "@/lib/random-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "length",
        "label": "Number of bytes",
        "type": "number",
        "defaultValue": "32"
    },
    {
        "id": "format",
        "label": "Output",
        "type": "select",
        "defaultValue": "hex",
        "options": [
            {
                "value": "hex",
                "label": "Hex"
            },
            {
                "value": "base64",
                "label": "Base64"
            },
            {
                "value": "base64url",
                "label": "Base64URL"
            },
            {
                "value": "array",
                "label": "Decimal array"
            },
            {
                "value": "c",
                "label": "C array (0x..)"
            },
            {
                "value": "binary",
                "label": "Binary"
            }
        ]
    }
];

export function RandomBytesGeneratorPage() {
    return <FormTool name="Random Bytes Generator" description="Generate cryptographically secure random bytes as hex, Base64 or arrays." fields={FIELDS} calculate={(fields) => generateRandomBytes(fields)} />;
}
