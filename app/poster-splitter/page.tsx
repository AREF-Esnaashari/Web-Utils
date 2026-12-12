import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("poster-splitter");

export default function Page() {
    return <CatalogToolPage slug="poster-splitter" />;
}
