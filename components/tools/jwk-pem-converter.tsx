"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { jwkPemConvert } from "@/lib/web-crypto-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "text",
        "label": "JWK (JSON) or PEM key",
        "type": "textarea",
        "defaultValue": ""
    }
];

export function JwkPemConverterPage() {
    return <FormTool name="JWK PEM Converter" description="Convert keys between JWK and PEM (RSA, EC and Ed25519)." fields={FIELDS} calculate={(fields) => jwkPemConvert(fields)} />;
}
