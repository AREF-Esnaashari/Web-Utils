"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { luhnCardValidator } from "@/lib/tools/security";

export function LuhnCardValidatorPage() {
    return (
        <TextTool
            name="LUHN Card Validator"
            description="LUHN Card Validator hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await luhnCardValidator(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
