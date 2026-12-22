import { PdfTableExtractorPage } from "@/components/tools/pdf-table-extractor";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-table-extractor");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfTableExtractorPage />}>
            <ToolHelp path="/pdf-table-extractor" />
        </ToolPageShell>
    );
}
