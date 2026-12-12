import { VatSalesTaxCalculatorPage } from "@/components/tools/vat-sales-tax-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("vat-sales-tax-calculator");

export default function Page() {
    return <VatSalesTaxCalculatorPage />;
}
