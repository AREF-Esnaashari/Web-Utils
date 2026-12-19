"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { chromaKeyRemover } from "@/lib/tools/image";

export function ChromaKeyRemoverPage() {
    return (
        <FileTool
            name="Chroma Key Remover"
            description="Chroma Key Remover edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => chromaKeyRemover(files, fields, text)}
        />
    );
}
