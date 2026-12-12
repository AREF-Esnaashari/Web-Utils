"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { outlookMsgViewer } from "@/lib/tools/files";

export function OutlookMsgViewerPage() {
    return (
        <FileTool
            name="Outlook Msg Viewer"
            description="Outlook Msg Viewer inspects or converts files in this browser."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => outlookMsgViewer(files, fields, text)}
        />
    );
}
