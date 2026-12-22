"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { sshFingerprint } from "@/lib/web-crypto-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "text",
        "label": "SSH public key(s)",
        "type": "textarea",
        "defaultValue": "",
        "placeholder": "ssh-ed25519 AAAAC3Nza... user@host"
    }
];

export function SshKeyFingerprintPage() {
    return <FormTool name="SSH Key Fingerprint" description="Get the SHA256 fingerprint of SSH public keys." fields={FIELDS} calculate={(fields) => sshFingerprint(fields)} />;
}
