import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("query-string-parser");

export default function Page() {
    return <CatalogToolPage slug="query-string-parser" />;
}
