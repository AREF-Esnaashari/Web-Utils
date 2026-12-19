"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { levelsCurvesEditor } from "@/lib/tools/image";

export function LevelsCurvesEditorPage() {
    return (
        <FileTool
            name="Levels Curves Editor"
            description="Levels Curves Editor edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => levelsCurvesEditor(files, fields, text)}
        />
    );
}
