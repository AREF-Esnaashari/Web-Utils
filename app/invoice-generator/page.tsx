import { InvoiceGeneratorPage } from "@/components/tools/invoice-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("invoice-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<InvoiceGeneratorPage />}>
            <ToolHelp path="/invoice-generator" />
        </ToolPageShell>
    );
}
