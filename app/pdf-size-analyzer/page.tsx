import { PdfSizeAnalyzerPage } from "@/components/tools/pdf-size-analyzer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-size-analyzer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfSizeAnalyzerPage />}>
            <ToolHelp path="/pdf-size-analyzer" />
        </ToolPageShell>
    );
}
