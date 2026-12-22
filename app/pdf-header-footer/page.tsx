import { PdfHeaderFooterPage } from "@/components/tools/pdf-header-footer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-header-footer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfHeaderFooterPage />}>
            <ToolHelp path="/pdf-header-footer" />
        </ToolPageShell>
    );
}
