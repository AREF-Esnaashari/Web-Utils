"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { smartQuotesToStraight } from "@/lib/text-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "dashes",
        "label": "Also replace en/em dashes and ellipses",
        "kind": "checkbox",
        "defaultValue": "false"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: smartQuotesToStraight(text, values) };
}

export function SmartQuotesToStraightPage() {
    return (
        <LiveTextTool
            name="Smart Quotes To Straight"
            description="Replace curly quotes and primes with straight ASCII quotes."
            options={OPTIONS}
            compute={compute}
            filename="smart-quotes-to-straight.txt"
        />
    );
}
