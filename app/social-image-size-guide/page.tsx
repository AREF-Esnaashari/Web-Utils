import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("social-image-size-guide");

export default function Page() {
    return <CatalogToolPage slug="social-image-size-guide" />;
}
