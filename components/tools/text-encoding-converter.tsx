"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { textEncodingConverter } from "@/lib/tools/files";

export function TextEncodingConverterPage() {
    return (
        <FileTool
            name="Text Encoding Converter"
            description="Text Encoding Converter inspects or converts files in this browser."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => textEncodingConverter(files, fields, text)}
        />
    );
}
