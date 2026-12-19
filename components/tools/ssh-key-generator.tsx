"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { sshKeyGenerator } from "@/lib/tools/security";

export function SshKeyGeneratorPage() {
    return (
        <TextTool
            name="SSH Key Generator"
            description="SSH Key Generator hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await sshKeyGenerator(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
