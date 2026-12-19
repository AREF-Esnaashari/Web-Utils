"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { sshKeyFingerprint } from "@/lib/tools/security";

export function SshKeyFingerprintPage() {
    return (
        <TextTool
            name="SSH Key Fingerprint"
            description="SSH Key Fingerprint hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await sshKeyFingerprint(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
