import { DeletePdfPagesPage } from "@/components/tools/delete-pdf-pages";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("delete-pdf-pages");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DeletePdfPagesPage />}>
            <ToolHelp path="/delete-pdf-pages" />
        </ToolPageShell>
    );
}
