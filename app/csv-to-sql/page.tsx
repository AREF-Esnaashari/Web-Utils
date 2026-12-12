import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-to-sql");

export default function Page() {
    return <CatalogToolPage slug="csv-to-sql" />;
}
