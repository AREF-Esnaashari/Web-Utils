"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { decodeCertificate } from "@/lib/x509";

const FIELDS: FormToolField[] = [
    {
        "id": "pem",
        "label": "Certificate or CSR (PEM)",
        "type": "textarea",
        "defaultValue": "",
        "placeholder": "-----BEGIN CERTIFICATE-----"
    }
];

export function CertificateDecoderPage() {
    return <FormTool name="Certificate Decoder" description="Decode PEM certificates and CSRs: subject, issuer, dates, SANs and fingerprints." fields={FIELDS} calculate={(fields) => decodeCertificate(fields)} />;
}
