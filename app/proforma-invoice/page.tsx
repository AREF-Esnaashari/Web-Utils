import { ProformaInvoicePage } from "@/components/tools/proforma-invoice";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("proforma-invoice");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ProformaInvoicePage />}>
            <ToolHelp path="/proforma-invoice" />
        </ToolPageShell>
    );
}
