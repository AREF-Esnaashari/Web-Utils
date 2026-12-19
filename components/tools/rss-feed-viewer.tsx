"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { rssFeedViewer } from "@/lib/tools/text";

export function RssFeedViewerPage() {
    return (
        <TextTool
            name="RSS Feed Viewer"
            description="RSS Feed Viewer builds social or marketing text on this device."
            transform={(text, fields) => rssFeedViewer(text, fields)}
        />
    );
}
