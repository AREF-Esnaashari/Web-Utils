import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-urls");

export default function Page() {
    return <CatalogToolPage slug="extract-urls" />;
}
