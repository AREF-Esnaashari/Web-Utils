import { RemovePdfPageRangesPage } from "@/components/tools/remove-pdf-page-ranges";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("remove-pdf-page-ranges");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RemovePdfPageRangesPage />}>
            <ToolHelp path="/remove-pdf-page-ranges" />
        </ToolPageShell>
    );
}
