import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-pdf-pages");

export default function Page() {
    return <CatalogToolPage slug="extract-pdf-pages" />;
}
