import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-odd-even-pages");

export default function Page() {
    return <CatalogToolPage slug="extract-odd-even-pages" />;
}
