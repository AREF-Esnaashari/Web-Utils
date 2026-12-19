"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { audioInspector } from "@/lib/tools/audio";

export function AudioInspectorPage() {
    return (
        <FileTool
            name="Audio Inspector"
            description="Audio Inspector works with audio or video in this browser."
            accept="audio/*,video/*"
            multiple={false}
            runTool={(files, fields, text) => audioInspector(files, fields, text)}
        />
    );
}
