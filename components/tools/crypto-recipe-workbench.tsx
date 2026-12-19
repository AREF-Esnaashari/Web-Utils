"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { cryptoRecipeWorkbench } from "@/lib/tools/security";

export function CryptoRecipeWorkbenchPage() {
    return (
        <TextTool
            name="Crypto Recipe Workbench"
            description="Crypto Recipe Workbench hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await cryptoRecipeWorkbench(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
