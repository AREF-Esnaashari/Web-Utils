import { AddPdfPageNumbersPage } from "@/components/tools/add-pdf-page-numbers";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-pdf-page-numbers");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AddPdfPageNumbersPage />}>
            <ToolHelp path="/add-pdf-page-numbers" />
        </ToolPageShell>
    );
}
