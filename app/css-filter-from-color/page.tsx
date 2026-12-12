import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-filter-from-color");

export default function Page() {
    return <CatalogToolPage slug="css-filter-from-color" />;
}
