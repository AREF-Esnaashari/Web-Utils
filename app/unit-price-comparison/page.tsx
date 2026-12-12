import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("unit-price-comparison");

export default function Page() {
    return <CatalogToolPage slug="unit-price-comparison" />;
}
