"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { commonPorts } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: commonPorts(text) };
}

export function CommonPortsReferencePage() {
    return (
        <LiveTextTool
            name="Common Ports Reference"
            description="Look up common TCP and UDP port numbers and their services."
            options={OPTIONS}
            compute={compute}
            filename="common-ports-reference.txt"
        />
    );
}
