import { RemoveBlankPdfPagesPage } from "@/components/tools/remove-blank-pdf-pages";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("remove-blank-pdf-pages");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RemoveBlankPdfPagesPage />}>
            <ToolHelp path="/remove-blank-pdf-pages" />
        </ToolPageShell>
    );
}
