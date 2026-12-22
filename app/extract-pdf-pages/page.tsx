import { ExtractPdfPagesPage } from "@/components/tools/extract-pdf-pages";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-pdf-pages");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ExtractPdfPagesPage />}>
            <ToolHelp path="/extract-pdf-pages" />
        </ToolPageShell>
    );
}
