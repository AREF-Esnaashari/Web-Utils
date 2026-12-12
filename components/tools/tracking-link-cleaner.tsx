"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { trackingLinkCleaner } from "@/lib/tools/developer";

export function TrackingLinkCleanerPage() {
    return (
        <TextTool
            name="Tracking Link Cleaner"
            description="Tracking Link Cleaner runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => trackingLinkCleaner(text, fields)}
        />
    );
}
