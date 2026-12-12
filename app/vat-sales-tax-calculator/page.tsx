import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("vat-sales-tax-calculator");

export default function Page() {
    return <CatalogToolPage slug="vat-sales-tax-calculator" />;
}
