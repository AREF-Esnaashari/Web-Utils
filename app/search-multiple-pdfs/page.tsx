import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("search-multiple-pdfs");

export default function Page() {
    return <CatalogToolPage slug="search-multiple-pdfs" />;
}
