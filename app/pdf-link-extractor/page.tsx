import { PdfLinkExtractorPage } from "@/components/tools/pdf-link-extractor";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-link-extractor");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfLinkExtractorPage />}>
            <ToolHelp path="/pdf-link-extractor" />
        </ToolPageShell>
    );
}
