import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-duplicate-rows");

export default function Page() {
    return <CatalogToolPage slug="csv-duplicate-rows" />;
}
