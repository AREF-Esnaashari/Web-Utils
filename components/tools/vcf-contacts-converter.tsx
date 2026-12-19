"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { vcfContactsConverter } from "@/lib/tools/files";

export function VcfContactsConverterPage() {
    return (
        <FileTool
            name="VCF Contacts Converter"
            description="VCF Contacts Converter inspects or converts files in this browser."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => vcfContactsConverter(files, fields, text)}
        />
    );
}
