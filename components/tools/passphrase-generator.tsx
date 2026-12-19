"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { passphraseGenerator } from "@/lib/tools/security";

export function PassphraseGeneratorPage() {
    return (
        <TextTool
            name="Passphrase Generator"
            description="Passphrase Generator hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await passphraseGenerator(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
