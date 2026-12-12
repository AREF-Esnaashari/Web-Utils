import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sepia-filter");

export default function Page() {
    return <CatalogToolPage slug="sepia-filter" />;
}
