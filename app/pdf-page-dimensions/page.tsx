import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-page-dimensions");

export default function Page() {
    return <CatalogToolPage slug="pdf-page-dimensions" />;
}
