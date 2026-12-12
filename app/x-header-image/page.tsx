import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("x-header-image");

export default function Page() {
    return <CatalogToolPage slug="x-header-image" />;
}
