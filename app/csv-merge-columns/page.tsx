import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-merge-columns");

export default function Page() {
    return <CatalogToolPage slug="csv-merge-columns" />;
}
