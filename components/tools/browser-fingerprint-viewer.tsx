"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { browserFingerprintViewer } from "@/lib/tools/security";

export function BrowserFingerprintViewerPage() {
    return (
        <TextTool
            name="Browser Fingerprint Viewer"
            description="Browser Fingerprint Viewer hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await browserFingerprintViewer(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
