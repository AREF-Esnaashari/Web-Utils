"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { backupCodesGenerator } from "@/lib/tools/security";

export function BackupCodesGeneratorPage() {
    return (
        <TextTool
            name="Backup Codes Generator"
            description="Backup Codes Generator hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await backupCodesGenerator(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
