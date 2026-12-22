"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { pemDerConvert } from "@/lib/web-crypto-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "mode",
        "label": "Direction",
        "type": "select",
        "defaultValue": "to-der",
        "options": [
            {
                "value": "to-der",
                "label": "PEM to DER"
            },
            {
                "value": "to-pem",
                "label": "DER to PEM"
            }
        ]
    },
    {
        "id": "text",
        "label": "Input",
        "type": "textarea",
        "defaultValue": ""
    },
    {
        "id": "label",
        "label": "PEM label (for DER to PEM)",
        "type": "text",
        "defaultValue": "CERTIFICATE"
    }
];

export function PemDerConverterPage() {
    return <FormTool name="PEM DER Converter" description="Convert between PEM and DER (Base64 or hex) for certificates and keys." fields={FIELDS} calculate={(fields) => pemDerConvert(fields)} />;
}
