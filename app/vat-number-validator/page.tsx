import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("vat-number-validator");

export default function Page() {
    return <CatalogToolPage slug="vat-number-validator" />;
}
