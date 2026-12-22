"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { decodeJwt } from "@/lib/security-text-tools";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: decodeJwt(text) };
}

export function JwtDecoderPage() {
    return (
        <LiveTextTool
            name="JWT Decoder"
            description="Decode a JSON Web Token's header and payload without sending it anywhere."
            options={OPTIONS}
            compute={compute}
            filename="jwt-decoder.txt"
        />
    );
}
