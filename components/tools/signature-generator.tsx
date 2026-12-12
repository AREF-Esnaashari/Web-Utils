"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { signatureGenerator } from "@/lib/tools/image";

export function SignatureGeneratorPage() {
    return (
        <FileTool
            name="Signature Generator"
            description="Signature Generator edits images in this tab. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => signatureGenerator(files, fields, text)}
        />
    );
}
