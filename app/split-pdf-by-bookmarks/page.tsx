import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("split-pdf-by-bookmarks");

export default function Page() {
    return <CatalogToolPage slug="split-pdf-by-bookmarks" />;
}
