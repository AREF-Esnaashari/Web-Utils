import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("insert-blank-pdf-pages");

export default function Page() {
    return <CatalogToolPage slug="insert-blank-pdf-pages" />;
}
