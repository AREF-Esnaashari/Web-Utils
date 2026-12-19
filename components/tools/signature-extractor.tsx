"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { signatureExtractor } from "@/lib/tools/image";

export function SignatureExtractorPage() {
    return (
        <FileTool
            name="Signature Extractor"
            description="Signature Extractor edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => signatureExtractor(files, fields, text)}
        />
    );
}
