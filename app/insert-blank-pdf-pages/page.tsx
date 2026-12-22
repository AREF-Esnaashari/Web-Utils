import { InsertBlankPdfPagesPage } from "@/components/tools/insert-blank-pdf-pages";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("insert-blank-pdf-pages");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<InsertBlankPdfPagesPage />}>
            <ToolHelp path="/insert-blank-pdf-pages" />
        </ToolPageShell>
    );
}
