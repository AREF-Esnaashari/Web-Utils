import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-cleaner");

export default function Page() {
    return <CatalogToolPage slug="csv-cleaner" />;
}
