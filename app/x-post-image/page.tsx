import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("x-post-image");

export default function Page() {
    return <CatalogToolPage slug="x-post-image" />;
}
