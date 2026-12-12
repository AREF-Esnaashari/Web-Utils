import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-formatter");

export default function Page() {
    return <CatalogToolPage slug="csv-formatter" />;
}
