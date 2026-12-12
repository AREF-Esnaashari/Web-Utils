import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-pdf-images");

export default function Page() {
    return <CatalogToolPage slug="extract-pdf-images" />;
}
