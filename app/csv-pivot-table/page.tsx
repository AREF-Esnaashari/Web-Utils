import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-pivot-table");

export default function Page() {
    return <CatalogToolPage slug="csv-pivot-table" />;
}
