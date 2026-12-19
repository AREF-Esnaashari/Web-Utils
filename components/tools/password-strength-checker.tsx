"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { passwordStrengthChecker } from "@/lib/tools/security";

export function PasswordStrengthCheckerPage() {
    return (
        <TextTool
            name="Password Strength Checker"
            description="Password Strength Checker hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await passwordStrengthChecker(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
