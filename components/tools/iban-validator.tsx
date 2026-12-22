"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { validateIbans } from "@/lib/security-text-tools";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: validateIbans(text) };
}

export function IbanValidatorPage() {
    return (
        <LiveTextTool
            name="IBAN Validator"
            description="Validate IBANs with the country length and mod-97 check digits."
            options={OPTIONS}
            compute={compute}
            filename="iban-validator.txt"
        />
    );
}
