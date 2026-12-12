import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("luhn-card-validator");

export default function Page() {
    return <CatalogToolPage slug="luhn-card-validator" />;
}
