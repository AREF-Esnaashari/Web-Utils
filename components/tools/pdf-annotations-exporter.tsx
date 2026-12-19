"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { pdfAnnotationsExporter } from "@/lib/tools/pdf";

export function PdfAnnotationsExporterPage() {
    return (
        <FileTool
            name="PDF Annotations Exporter"
            description="PDF Annotations Exporter edits a PDF in this browser. The file never leaves the device."
            accept="application/pdf,.pdf"
            multiple={false}
            runTool={(files, fields, text) => pdfAnnotationsExporter(files, fields, text)}
        />
    );
}
