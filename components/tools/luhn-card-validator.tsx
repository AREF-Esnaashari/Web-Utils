"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { validateLuhn } from "@/lib/security-text-tools";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: validateLuhn(text) };
}

export function LuhnCardValidatorPage() {
    return (
        <LiveTextTool
            name="Luhn Card Validator"
            description="Check card and ID numbers with the Luhn checksum and detect the card brand."
            options={OPTIONS}
            compute={compute}
            filename="luhn-card-validator.txt"
        />
    );
}
