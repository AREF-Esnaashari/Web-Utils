import { AddPdfMarginsPage } from "@/components/tools/add-pdf-margins";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-pdf-margins");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AddPdfMarginsPage />}>
            <ToolHelp path="/add-pdf-margins" />
        </ToolPageShell>
    );
}
