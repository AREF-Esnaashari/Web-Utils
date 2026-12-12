import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("proforma-invoice");

export default function Page() {
    return <CatalogToolPage slug="proforma-invoice" />;
}
