import { PdfAnnotationsExporterPage } from "@/components/tools/pdf-annotations-exporter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-annotations-exporter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfAnnotationsExporterPage />}>
            <ToolHelp path="/pdf-annotations-exporter" />
        </ToolPageShell>
    );
}
