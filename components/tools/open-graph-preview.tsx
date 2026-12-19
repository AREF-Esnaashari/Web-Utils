"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { openGraphPreview } from "@/lib/tools/text";

export function OpenGraphPreviewPage() {
    return (
        <TextTool
            name="Open Graph Preview"
            description="Open Graph Preview builds social or marketing text on this device."
            fields={[{"id":"a","label":"Title","type":"text","placeholder":"Web Utils"},{"id":"b","label":"Description","type":"text","placeholder":"Client-side tools"}]}
            transform={(text, fields) => openGraphPreview(text, fields)}
        />
    );
}
