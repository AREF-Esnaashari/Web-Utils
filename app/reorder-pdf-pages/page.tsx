import { ReorderPdfPagesPage } from "@/components/tools/reorder-pdf-pages";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("reorder-pdf-pages");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ReorderPdfPagesPage />}>
            <ToolHelp path="/reorder-pdf-pages" />
        </ToolPageShell>
    );
}
