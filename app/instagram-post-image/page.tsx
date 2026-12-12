import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("instagram-post-image");

export default function Page() {
    return <CatalogToolPage slug="instagram-post-image" />;
}
