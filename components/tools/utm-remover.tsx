"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { removeUtm } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: removeUtm(text) };
}

export function UtmRemoverPage() {
    return (
        <LiveTextTool
            name="UTM Remover"
            description="Strip utm_source, utm_medium and other UTM parameters from links."
            options={OPTIONS}
            compute={compute}
            filename="utm-remover.txt"
        />
    );
}
