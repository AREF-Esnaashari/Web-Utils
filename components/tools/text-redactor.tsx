"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { textRedactor } from "@/lib/tools/security";

export function TextRedactorPage() {
    return (
        <TextTool
            name="Text Redactor"
            description="Text Redactor hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await textRedactor(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
