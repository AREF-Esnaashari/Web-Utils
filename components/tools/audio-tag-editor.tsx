"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { audioTagEditor } from "@/lib/tools/audio";

export function AudioTagEditorPage() {
    return (
        <FileTool
            name="Audio Tag Editor"
            description="Audio Tag Editor works with audio or video in this browser."
            accept="audio/*,video/*"
            multiple={false}
            runTool={(files, fields, text) => audioTagEditor(files, fields, text)}
        />
    );
}
