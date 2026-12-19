"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { serpSnippetPreview } from "@/lib/tools/text";

export function SerpSnippetPreviewPage() {
    return (
        <TextTool
            name="Serp Snippet Preview"
            description="Serp Snippet Preview builds social or marketing text on this device."
            fields={[{"id":"a","label":"Title","type":"text","placeholder":"Web Utils"},{"id":"b","label":"Description","type":"text","placeholder":"Client-side tools"}]}
            transform={(text, fields) => serpSnippetPreview(text, fields)}
        />
    );
}
