import { PdfAttachmentExtractorPage } from "@/components/tools/pdf-attachment-extractor";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-attachment-extractor");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfAttachmentExtractorPage />}>
            <ToolHelp path="/pdf-attachment-extractor" />
        </ToolPageShell>
    );
}
