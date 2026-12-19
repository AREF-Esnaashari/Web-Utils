"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { dummyFileGenerator } from "@/lib/tools/files";

export function DummyFileGeneratorPage() {
    return (
        <FileTool
            name="Dummy File Generator"
            description="Dummy File Generator inspects or converts files in this browser."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => dummyFileGenerator(files, fields, text)}
        />
    );
}
