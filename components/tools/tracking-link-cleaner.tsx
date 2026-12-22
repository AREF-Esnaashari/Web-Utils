"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { cleanTrackingLinks } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: cleanTrackingLinks(text) };
}

export function TrackingLinkCleanerPage() {
    return (
        <LiveTextTool
            name="Tracking Link Cleaner"
            description="Remove UTM, fbclid, gclid and other tracking parameters from links."
            options={OPTIONS}
            compute={compute}
            filename="tracking-link-cleaner.txt"
        />
    );
}
