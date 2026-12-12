import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("instagram-story-image");

export default function Page() {
    return <CatalogToolPage slug="instagram-story-image" />;
}
