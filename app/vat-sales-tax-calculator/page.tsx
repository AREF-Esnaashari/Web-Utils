import { VatSalesTaxCalculatorPage } from "@/components/tools/vat-sales-tax-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("vat-sales-tax-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<VatSalesTaxCalculatorPage />}>
            <ToolHelp path="/vat-sales-tax-calculator" />
        </ToolPageShell>
    );
}
