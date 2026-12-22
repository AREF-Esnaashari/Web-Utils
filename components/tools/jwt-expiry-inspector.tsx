"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { inspectJwtExpiry } from "@/lib/security-text-tools";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "stats", rows: inspectJwtExpiry(text) };
}

export function JwtExpiryInspectorPage() {
    return (
        <LiveTextTool
            name="JWT Expiry Inspector"
            description="Check whether a JWT has expired and when it was issued and becomes valid."
            options={OPTIONS}
            compute={compute}
            filename="jwt-expiry-inspector.txt"
        />
    );
}
