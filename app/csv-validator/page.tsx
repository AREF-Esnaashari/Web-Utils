import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-validator");

export default function Page() {
    return <CatalogToolPage slug="csv-validator" />;
}
