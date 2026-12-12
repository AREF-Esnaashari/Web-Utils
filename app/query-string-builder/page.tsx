import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("query-string-builder");

export default function Page() {
    return <CatalogToolPage slug="query-string-builder" />;
}
