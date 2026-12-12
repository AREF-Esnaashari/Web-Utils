import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-missing-values");

export default function Page() {
    return <CatalogToolPage slug="csv-missing-values" />;
}
