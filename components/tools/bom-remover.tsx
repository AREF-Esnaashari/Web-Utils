"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { bomRemover } from "@/lib/tools/files";

export function BomRemoverPage() {
    return (
        <FileTool
            name="Bom Remover"
            description="Bom Remover inspects or converts files in this browser."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => bomRemover(files, fields, text)}
        />
    );
}
