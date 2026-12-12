import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("epub-to-text");

export default function Page() {
    return <CatalogToolPage slug="epub-to-text" />;
}
